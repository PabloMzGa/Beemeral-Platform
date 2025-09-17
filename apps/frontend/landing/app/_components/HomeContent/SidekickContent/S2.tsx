import {
  Accordion,
  Card,
  Image,
  Text,
  Badge,
  Button,
  Group,
} from "@mantine/core";
import { IconFile, IconFile3d, IconFilePencil } from "@tabler/icons-react";
import FileType from "../../FileType";

export default function S2() {
  return (
    <div id="S2">
      <Group justify="center" mt="lg" mb="lg">
        <Text fw={500} size="xl">
          Multiple files, one flow
        </Text>
      </Group>

      <Text size="sm" c="dimmed" mb="lg">
        Work with files in various formats within the same work window, store
        everything you need to develop your project.
      </Text>

      <div style={{ width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: "10px" }}>
          <FileType icon={<IconFile3d size={150} color="#eee" />} text=".GLB" />
          <FileType icon={<IconFile3d size={150} color="#eee" />} text=".FBX" />
          <FileType icon={<IconFile3d size={150} color="#eee" />} text=".OBJ" />
          <FileType
            icon={<IconFilePencil size={150} color="#eee" />}
            text=".PNG"
          />
          <FileType
            icon={<IconFilePencil size={150} color="#eee" />}
            text=".JPG"
          />
        </div>
        <div
          style={{
            backgroundColor: "white",
            position: "relative",
            width: "100%",
            minHeight: "50px",
            top: "-55px",
            filter: "blur(10px)",
          }}
        >
        </div>
      </div>
    </div>
  );
}
