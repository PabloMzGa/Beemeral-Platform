import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import * as fs from "fs";
import { createReadStream } from "fs";
import dotenv from "dotenv";
import { AssetType, BeemeralUser, User } from "@prisma/client";
import cookieParser from "cookie-parser";
import prisma from "./PrismaClientProvider";
import { ValidateUserSessionToken } from "./ValidateCurrentUserSession";
import { spawn } from "child_process";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { PNG } from "pngjs";

import multer from "multer";

import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import sharp from "sharp";

const express = require("express");
//const bodyParser = require("body-parser");
const app = express();
const cors = require("cors");
const PORT = process.env.PORT || 3501;
// I think there's a bug in CORS, because if I set the wrong localhost, the request is processed and the file is uploaded, but the response is not returned.
// The request should be blocked directly
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://app.beemeral.com",
      "http://localhost:3001",
    ],
    credentials: true,
  })
);
//app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// TODO: Control origins only from app.beemeral.com in production

//TypeScript Configuration
declare global {
  namespace Express {
    interface Request {
      file?: Express.Multer.File;
    }
  }
}
/*
interface Token {
  id: string;
  email: string;
  username: string;
  iat: number;
  exp: number;
}*/

// Middleware para subir archivos
dotenv.config();
// Multer configuration
var storage = multer.diskStorage({
  destination: function (
    req: Request,
    file: Express.Multer.File,
    cb: Function
  ) {
    const uuid = uuidv4();
    const dir = "temp_files/" + uuid;
    fs.mkdirSync(dir, { recursive: true });
    req.body.uuid = uuid; // Save the UUID for later use
    cb(null, dir);
  },
  filename: function (req: Request, file: Express.Multer.File, cb: Function) {
    cb(null, "file");
  },
});
var upload = multer({ storage: storage });

// POST method to receive the file
app.post(
  "/post-asset",
  // Include the multer middleware to upload the file
  upload.single("file"),
  // Function that executes when uploading the file
  async (req: Request, res: Response) => {
    console.log("POST /post-asset");

    const file = req.file as Express.Multer.File;
    const originalName = removeFileExtension(req.body.originalName) as string;
    const assetFileExtension = getFileExtension(req.body.originalName);
    const projectId = Number(req.body.projectId) as Number;

    console.log("Project ID: " + projectId);
    const mimeType = file.mimetype;

    const folderPath = "./temp_files/" + req.body.uuid;
    console.log(originalName);

    // Rename the file to have the original name, since special characters get modified.
    fs.renameSync(
      folderPath + "/file",
      folderPath + "/" + originalName + "." + assetFileExtension
    );

    if (!req.cookies) {
      console.log("No cookies found");
      res.status(401).json({ message: "Unauthorized", success: false });
      return;
    }

    let sessionCookie = "";
    let csrfToken = "";

    if (process.env.NODE_ENV === "development") {
      sessionCookie = req.cookies["next-auth.session-token"] as string;
      csrfToken = req.cookies["next-auth.csrf-token"] as string;
    } else if (process.env.NODE_ENV === "production") {
      sessionCookie = req.cookies["__Secure-next-auth.session-token"] as string;
      csrfToken = req.cookies["__Secure-next-auth.csrf-token"] as string;
    }

    if ((sessionCookie == "")) {
      console.log("Session cookie not found");
      res.status(401).json({ message: "Unauthorized", success: false });
      return;
    }

    // Validate user session

    const csrfTokenFromHeader = req.headers["x-csrf-token"] as string;

    // Check if the CSRF token is valid to prevent CSRF attacks
    if(!csrfToken.includes(csrfTokenFromHeader)) {
      console.log("Invalid CSRF token");
      res.status(401).json({ message: "Unauthorized", success: false });
      return;
    }

    const validatedUser = (await ValidateUserSessionToken(
      sessionCookie
    )) as User & { beemeralUser: BeemeralUser };

    if (!validatedUser) {
      console.log("Usuario no validado!");
      res.status(401).json({ message: "Unauthorized", success: false });
      return;
    }

    const fileSize = file.size;
    const fileSizeInMegabytes = fileSize / (1024 * 1024);

    switch (validatedUser.beemeralUser.tier) {
      case 1:
        if (fileSizeInMegabytes > 25) {
          deletePath(folderPath);
          res.status(400).json({ message: "File too big", success: false });
          return;
        }

        if (
          Number(BigInt(fileSize) + validatedUser.beemeralUser.storageUsed) /
            1024 ** 3 >
          Number(process.env.INDIE_MAX_STORAGE_GB!)
        ) {
          console.log("ERROR: Not enough space for tier 1");
          deletePath(folderPath);
          res.status(400).json({
            message: "ERROR: Not enough space for tier 1",
            success: false,
          });
          return;
        }

      case 2:
        if (fileSizeInMegabytes > 100) {
          deletePath(folderPath);
          res.status(400).json({ message: "File too big", success: false });
          return;
        }

        if (
          Number(BigInt(fileSize) + validatedUser.beemeralUser.storageUsed) /
            1024 ** 3 >
          Number(process.env.PRO_MAX_STORAGE_GB!)
        ) {
          console.log("ERROR: Not enough space for tier 2");
          deletePath(folderPath);
          res.status(400).json({
            message: "ERROR: Not enough space for tier 2",
            success: false,
          });
          return;
        }
      case 3:
        if (fileSizeInMegabytes > 250) {
          deletePath(folderPath);
          res.status(400).json({ message: "File too big", success: false });
          return;
        }
        if (
          Number(BigInt(fileSize) + validatedUser.beemeralUser.storageUsed) /
            1024 ** 3 >
          Number(process.env.ADVANCED_MAX_STORAGE_GB!)
        ) {
          console.log("ERROR: Not enough space for tier 3");
          deletePath(folderPath);
          res.status(400).json({
            message: "ERROR: Not enough space for tier 3",
            success: false,
          });
          return;
        }
    }

    // Filter by file type. In the future, we will need to filter by file type and extension

    const saveFilePath =
      folderPath + "/" + originalName + "." + assetFileExtension;
    console.log("File saved in: " + saveFilePath);
    console.log("UUID: " + req.body.uuid);

    let thumbnailFilePath = "";
    switch (mimeType) {
      case "application/octet-stream": {
        const route = "./diagnoser.py";
        const diagnosticPromise = await diagnoseWithBlender(
          route,
          saveFilePath,
          folderPath,
          res
        );
        await prisma.assetInfo_3D.create({
          data: {
            id: req.body.uuid as string,
            triangleDensityValue: diagnosticPromise.diagnostic
              .triangle_density_value as number,
            unoptimizedFacesCount: diagnosticPromise.diagnostic
              .unoptimized_faces_count as number,
            doubleVerticesCount: diagnosticPromise.diagnostic
              .double_vertices_count as number,
            vertexDensityValue: diagnosticPromise.diagnostic
              .vertex_density_value as number,
            ngonCount: diagnosticPromise.diagnostic.ngon_count as number,
            reversedFacesCount: diagnosticPromise.diagnostic
              .reversed_faces_count as number,
            vertexCount: diagnosticPromise.diagnostic.vertex_count as number,
            splitNormalsCount: diagnosticPromise.diagnostic
              .split_normals_count as number,
            uvVertexCount: diagnosticPromise.diagnostic
              .uv_vertex_count as number,
            sizeMagnitude: diagnosticPromise.diagnostic
              .size_magnitude as number,
            triangleCount: diagnosticPromise.diagnostic
              .triangle_count as number,
            faceCount: diagnosticPromise.diagnostic.face_count as number,
          },
        });

        //Comprueba si estamos subiendo el asset a un proyecto o al contexto general
        if (projectId.valueOf() > 0) {
          // Guardar el JSON en la base de datos
          await prisma.asset.create({
            data: {
              id: req.body.uuid as string,
              // En un futuro tendremos que comprobar si el nombre del archivo es el mismo que el objeto y la mesh para diagnosticarla
              name: originalName as string,
              fileSize: fileSize,
              fileExtension: assetFileExtension as string,
              updatedDate: new Date(req.body.lastModifiedDate),
              users: { connect: { id: validatedUser.beemeralUser.id } },
              uploader: { connect: { id: validatedUser.beemeralUser.id } },
              projects: { connect: { id: Number(projectId) } },
              assetType: AssetType.THREE_D,
              assetInfo3d: {
                connect: { id: req.body.uuid as string },
              },
            },
          });
        } else {
          await prisma.asset.create({
            data: {
              id: req.body.uuid as string,
              // En un futuro tendremos que comprobar si el nombre del archivo es el mismo que el objeto y la mesh para diagnosticarla
              name: originalName as string,
              fileSize: fileSize,
              updatedDate: new Date(req.body.lastModifiedDate),
              fileExtension: assetFileExtension as string,
              users: { connect: { id: validatedUser.beemeralUser.id } },
              uploader: { connect: { id: validatedUser.beemeralUser.id } },
              assetType: AssetType.THREE_D,
              assetInfo3d: {
                connect: { id: req.body.uuid as string },
              },
            },
          });
        }

        // Indicamos el espacio usado por el usuario al subir el archivo
        await prisma.beemeralUser.update({
          where: {
            id: validatedUser.beemeralUser.id,
          },
          data: {
            storageUsed: {
              increment: fileSize,
            },
          },
        });

        console.log("Asset saved in database");

        // Preparamos para subir el render
        const renderFilePath = folderPath + "/" + originalName + ".png";
        thumbnailFilePath = folderPath + "/" + originalName + "_thumbnail.webp";

        console.log("Creando thumbnail...");
        await sharp(renderFilePath)
          .toFormat("webp")
          .toFile(thumbnailFilePath)
          .then((info) => {
            console.log("Thumbnail created");
          })
          .catch((err) => {
            console.error(err);
            return res
              .status(500)
              .json({ message: "Error converting to webp", sussccess: false });
          });
        break;
      }
      case "image/png":
      case "image/jpeg":
      case "image/jpg": {
        if (assetFileExtension === "png") {
          const metadata = await getPNGInfo(saveFilePath);
          console.log(metadata);
          const pngInfo: ImageInfo = {
            width: metadata.width,
            height: metadata.height,
            interlace: metadata.interlace,
            hasAlpha: metadata.alpha,
            bitDepth: metadata.depth,
            channelsCount:
              metadata.colorType == 0
                ? 1
                : metadata.colorType == 2
                ? 3
                : metadata.colorType == 3
                ? 1
                : metadata.colorType == 4
                ? 2
                : metadata.colorType == 6
                ? 4
                : 0,
            isPowerOfTwo:
              isPowerOfTwo(metadata.width) && isPowerOfTwo(metadata.height),
          };
          console.log(pngInfo);

          await prisma.assetInfo_Image.create({
            data: {
              id: req.body.uuid as string,
              width: pngInfo.width as number,
              height: pngInfo.height as number,
              channelsCount: pngInfo.channelsCount as number,
              bitDepth: pngInfo.bitDepth as number,
              hasInterlacing: pngInfo.interlace as boolean,
              hasAlpha: pngInfo.hasAlpha as boolean,
              isPowerOfTwo: pngInfo.isPowerOfTwo as boolean,
            },
          });
        } else if (
          assetFileExtension === "jpg" ||
          assetFileExtension === "jpeg"
        ) {
          const metadata = await GetSharpMetadata(saveFilePath);
          if (metadata && metadata?.width && metadata?.height) {
            const jpgInfo: ImageInfo = {
              width: metadata?.width as number,
              height: metadata?.height as number,
              bitDepth: 8,
              channelsCount: metadata?.channels as number,
              isPowerOfTwo:
                isPowerOfTwo(metadata?.width) && isPowerOfTwo(metadata?.height),
            };
            await prisma.assetInfo_Image.create({
              data: {
                id: req.body.uuid as string,
                width: jpgInfo.width as number,
                height: jpgInfo.height as number,
                channelsCount: jpgInfo.channelsCount as number,
                bitDepth: jpgInfo.bitDepth as number,
                isPowerOfTwo: jpgInfo.isPowerOfTwo as boolean,
              },
            });
          }
        }

        if (projectId.valueOf() > 0) {
          await prisma.asset.create({
            data: {
              id: req.body.uuid as string,
              name: originalName as string,
              fileSize: fileSize,
              fileExtension: assetFileExtension as string,
              updatedDate: new Date(req.body.lastModifiedDate),
              users: { connect: { id: validatedUser.beemeralUser.id } },
              uploader: { connect: { id: validatedUser.beemeralUser.id } },
              projects: { connect: { id: Number(projectId) } },
              assetType: AssetType.IMAGE,
              assetInfoImage: {
                connect: { id: req.body.uuid as string },
              },
            },
          });
        } else {
          await prisma.asset.create({
            data: {
              id: req.body.uuid as string,
              name: originalName as string,
              fileSize: fileSize,
              fileExtension: assetFileExtension as string,
              updatedDate: new Date(req.body.lastModifiedDate),
              users: { connect: { id: validatedUser.beemeralUser.id } },
              uploader: { connect: { id: validatedUser.beemeralUser.id } },
              assetType: AssetType.IMAGE,
              assetInfoImage: {
                connect: { id: req.body.uuid as string },
              },
            },
          });
        }

        // Indicamos el espacio usado por el usuario al subir el archivo
        await prisma.beemeralUser.update({
          where: {
            id: validatedUser.beemeralUser.id,
          },
          data: {
            storageUsed: {
              increment: fileSize,
            },
          },
        });

        console.log("Asset saved in database");

        console.log("Creando thumbnail...");

        thumbnailFilePath = folderPath + "/" + originalName + "_thumbnail.webp";

        await sharp(saveFilePath) // replace with your input image file
          .resize(256, 256)
          .toFormat("webp")
          .toFile(thumbnailFilePath) // replace with your output image file)
          .then((info) => {
            console.log("Thumbnail created");
          })
          .catch((err) => {
            console.error(err);
            return res
              .status(500)
              .json({ message: "Error converting to webp", sussccess: false });
          });
        break;
      }
    }

    // Crear el cliente de S3
    const s3Client = new S3Client({
      region: "eu-south-2",
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });
    const fileStream = createReadStream(saveFilePath);
    // Subir el archivo a S3
    await s3Client.send(
      new PutObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME!,
        Key: req.body.uuid + "." + assetFileExtension,
        Body: fileStream,
        ContentType: mimeType,
        StorageClass: "INTELLIGENT_TIERING",
      })
    );
    console.log("File uploaded to S3");

    const renderFileStream = fs.createReadStream(thumbnailFilePath);

    await s3Client.send(
      new PutObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME!,
        Key: req.body.uuid + "_thumbnail.webp",
        Body: renderFileStream,
        ContentType: "image/webp",
        StorageClass: "INTELLIGENT_TIERING",
      })
    );

    console.log("Thumbnail uploaded to S3");
    //Cuando todo ha terminado, eliminamos la carpeta temporal
    deletePath(folderPath);
    console.log("Folder deleted");

    return res.status(200).json({ message: "OK", sussccess: true });
  }
);

app.get("/get-asset/", async (req: Request, res: Response) => {
  const assetId = req.query.id as string;

  if (!req.cookies) {
    console.log("No se han encontrado cookies");
    res.status(401).json({ message: "Unauthorized", success: false });
    return;
  }

  let sessionCookie = "";
  let csrfToken = "";

  if (process.env.NODE_ENV === "development") {
    sessionCookie = req.cookies["next-auth.session-token"] as string;
    csrfToken = req.cookies["next-auth.csrf-token"] as string;
  } else if (process.env.NODE_ENV === "production") {
    sessionCookie = req.cookies["__Secure-next-auth.session-token"] as string;
    csrfToken = req.cookies["__Secure-next-auth.csrf-token"] as string;
  }

  if ((sessionCookie == "")) {
    console.log("No se ha encontrado la cookie de sesión");
    res.status(401).json({ message: "Unauthorized", success: false });
    return;
  }

  // Validate user session

  const csrfTokenFromHeader = req.headers["x-csrf-token"] as string;

  // Check if the CSRF token is valid to prevent CSRF attacks
  if(!csrfToken.includes(csrfTokenFromHeader)) {
    console.log(csrfTokenFromHeader)
    console.log(csrfToken);
    console.log("Invalid CSRF token");
    res.status(401).json({ message: "Unauthorized", success: false });
    return;
  }

  const validatedUser = (await ValidateUserSessionToken(
    sessionCookie
  )) as User & { beemeralUser: BeemeralUser };

  if (!validatedUser) {
    console.log("User not validated!");
    res.status(401).json({ message: "Unauthorized", success: false });
    return;
  }

  const asset = await prisma.asset.findFirst({
    where: {
      id: assetId,
    },
    include: {
      users: true,
    },
  });

  // Si el asset no existe, se devuelve un error
  if (asset == null) {
    console.log("No se ha encontrado el asset!");
    res.status(404).json({ message: "Asset not found", success: false });
  } else {
    console.log("Asset encontrado!");
    // Si el usuario no tiene permisos para descargar el asset, se devuelve un error
    if (asset.users[0].id != validatedUser.beemeralUser.id) {
      console.log("El usuario no tiene permisos para descargar este asset!");
      res.status(401).json({ message: "Unauthorized", success: false });
    }
    // Crear el cliente de S3
    const s3Client = new S3Client({
      region: "eu-south-2",
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });

    // Crear el comando para obtener el objeto de S3
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME!,
      Key: asset.id + "." + asset.fileExtension,
    });
    const signedUrl = await getSignedUrl(s3Client, command, {
      expiresIn: 300,
    }); //Expira en 300 segundos = 5 minutos
    console.log("Todo ha ido bien!");
    res.status(200).json({
      message: "OK",
      success: true,
      url: signedUrl,
      assetName: asset.name,
      assetExtension: asset.fileExtension,
    });
  }
});

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

// Function that removes the extension from a filename
function getFileExtension(filename: string): string {
  const lastPeriodIndex = filename.lastIndexOf(".");
  if (lastPeriodIndex !== -1) {
    const extension = filename.substring(lastPeriodIndex + 1).toLowerCase();
    return extension;
  }
  return "";
}

// TODO: Clean up variables
function diagnoseWithBlender(
  route: string,
  saveFilePath: string,
  folderPath: string,
  res: Response
): Promise<any> {
  let diagnostic: any;

  return new Promise((resolve, reject) => {
    const blenderProcess = spawn("blender", [
      "--background",
      "--python",
      //route,
      "./diagnoser.py",
      "--",
      saveFilePath,
    ]);

    console.log("Blender process started");
    let isLog: boolean = true;
    // Controla la salida de datos del proceso de Blender
    blenderProcess.stdout.on("data", async (data) => {
      console.log(data.toString());
      // Comprobar si hay errores
      const error = checkForErrors(data.toString());
      if (error != 0) {
        console.log("Blender encountered an error. Code: " + error);
        console.log(error);
        // TODO: Filter error code to return a more descriptive message
        deletePath(folderPath);
        switch (error) {
          case 1:
            res.status(500).json({
              message: "Extension not supported!",
              sussccess: false,
              code: error,
            });
            break;
          case 2:
            res.status(500).json({
              message: "Empty File!",
              sussccess: false,
              code: error,
            });
            break;
          case 3:
            res.status(500).json({
              message: "File contains more than one object!",
              sussccess: false,
              code: error,
            });
            break;

          default:
            res.status(500).json({
              message: "Blender process finished causing an error",
              code: error,
            });
            break;
        }

        resolve({
          message: "Blender process finished causing an error",
          code: error,
        });
      }

      // Extraer el JSON del log
      const tempDiagnostic = extractJSON(data.toString());
      if (tempDiagnostic) {
        diagnostic = tempDiagnostic;
      }
    });

    // Controla la salida de errores del proceso de Blender
    blenderProcess.on("error", (error) => {
      deletePath(folderPath);
      console.log("Folder deleted");
      // Handle the error here
      reject(error);
    });

    // Controls the Blender process completion
    blenderProcess.on("close", (code) => {
      console.log("Blender process finished");
      // TODO: Check if JSON was extracted correctly
      // Resolves the promise with the process exit code
      resolve({
        message: "Blender process finished",
        code: code,
        diagnostic: diagnostic,
      });
    });
  });
}

function checkForErrors(str: string): Number {
  const regex = /Exception\((\d+)\)/;
  const match = str.match(regex);

  if (match) {
    const exceptionNumber = match[1]; // This is the number inside "Exception(x)"
    return Number(exceptionNumber);
  } else {
    return 0;
  }
}

function extractJSON(inputString: string) {
  const regex = /{[^{}]*}|(\[.*?\])/g;
  const jsonMatch = inputString.match(regex);
  let jsonObject;

  if (jsonMatch) {
    try {
      jsonObject = JSON.parse(jsonMatch[0].toString());
    } catch (error) {
      console.error("Invalid JSON string:", error);
    }
  }
  return jsonObject;
}

function removeFileExtension(filename: string): string {
  const lastPeriodIndex = filename.lastIndexOf(".");
  if (lastPeriodIndex !== -1) {
    const nameWithoutExtension = filename.substring(0, lastPeriodIndex);
    return nameWithoutExtension;
  }
  return filename;
}

function deletePath(path: string): void {
  fs.rmSync(path, { recursive: true, force: true });
}

function getPNGInfo(saveFilePath: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const imageInfo: any = {};

    fs.createReadStream(saveFilePath)
      .pipe(new PNG())
      .on("metadata", (metadata) => {
        resolve(metadata);
      })
      .on("error", (err) => {
        reject(err);
      });
  });
}

function isPowerOfTwo(n: number | null | undefined) {
  if (n === null || n === undefined || n <= 0) {
    return false;
  }
  return (n & (n - 1)) === 0;
}

async function GetSharpMetadata(saveFilePath: string) {
  try {
    const metadata = await sharp(saveFilePath).metadata();
    return metadata;
  } catch (err) {
    console.error(err);
  }
}

interface ImageInfo {
  width: number;
  height: number;
  interlace?: boolean;
  hasAlpha?: boolean;
  bitDepth: number;
  channelsCount: number;
  isPowerOfTwo: boolean;
}


