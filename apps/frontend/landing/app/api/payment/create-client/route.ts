import { NextResponse, NextRequest } from "next/server";
import ValidateCurrentUserSession from "@/app/_utils/ValidateCurrentUserSession";
import prisma from "@/app/_providers/PrismaClientProvider";
import { User, BeemeralUser } from "@prisma/client";

export async function POST(request: NextRequest) {
  let customerId = "";
  try {
    const validatedUser = (await ValidateCurrentUserSession()) as User & {
      beemeralUser?: BeemeralUser;
    };
    if (!validatedUser || !validatedUser.beemeralUser) {
      return NextResponse.json(
        { message: "Not signed in!", success: false },
        { status: 403 }
      );
    }
    if (validatedUser.beemeralUser.tier > 0) {
      console.log(
        "User already has a tier, so it should be already registered on Stripe"
      );
      return NextResponse.json(
        {
          message:
            "User already has a tier, so it should be already registered on Stripe",
          success: false,
        },
        { status: 401 }
      );
    }

    const reqBody = await request.json();
    const addressInfo = reqBody.address;

    const companyName = reqBody.companyName;


    //Creamos el cliente en Stripe
    const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY!);
    const customer = await stripe.customers.create({
      address: {
        city: addressInfo.address.city,
        country: addressInfo.address.country,
        line1: addressInfo.address.line1,
        line2: addressInfo.address.line2,
        postal_code: addressInfo.address.postal_code,
        state: addressInfo.address.state,
      },
      email: validatedUser.email,
      name: companyName == "" ? addressInfo.name : companyName,
      metadata: {
        userId: validatedUser.beemeralUser.id,
      },
    });

    customerId = customer.id;

    const vatNumber = reqBody.vatNumber;
    //Si el usuario ha introducido una empresa, creamos el tax id en Stripe
    if (companyName != "" && vatNumber != "") {
      const taxIdType = GetTaxIdType(addressInfo.address.country);
      const taxId = await stripe.customers.createTaxId(customer.id, {
        type: taxIdType,
        value: vatNumber,
      });

    }

    await prisma.beemeralUser.update({
      where: {
        id: validatedUser.beemeralUser.id,
      },
      data: {
        stripeCustomerId: customerId,
      },
    });

    return NextResponse.json(
      { message: "OK", success: true, customerId: customer.id },
      { status: 200 }
    );
  } catch (error: any) {
    console.log("Error: ", error);
    if ((error.raw.code = "tax_id_invalid")) {
      return NextResponse.json(
        { vatError: true, customerId: customerId, success: false },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { message: "Error!", success: false },
      { status: 500 }
    );
  }
}

function GetTaxIdType(countryCode: string) {
  let taxIdType = "";

  switch (countryCode) {
    case "DE":
      taxIdType = "eu_vat";
      break;
    case "AD":
      taxIdType = "ad_nrt";
      break;
    case "SA":
      taxIdType = "sa_vat";
      break;
    case "AR":
      taxIdType = "ar_cuit";
      break;
    //TODO: Australia tiene dos tipos de tax id, uno que es el número de empresa y otro que es la referencia en la oficina de impuestos
    case "AU":
      taxIdType = "au_abn";
      break;
    case "AT":
      taxIdType = "eu_vat";
      break;
    case "BE":
      taxIdType = "eu_vat";
      break;
    case "BO":
      taxIdType = "bo_tin";
      break;
    //TODO: Brasil tiene dos tipos de tax id, uno para empresas y otro para personas físicas.
    // En principio solo vamos a usar el de empresas
    case "BR":
      taxIdType = "br_cnpj";
      break;
    case "BG":
      taxIdType = "bg_uic";
      break;
    //TODO: Canadá tiene chorrocientos tipos de tax id, entre ellos uno para cada región. Por ahora usamos este
    case "CA":
      taxIdType = "ca_bn";
      break;
    case "CL":
      taxIdType = "cl_tin";
      break;
    case "CN":
      taxIdType = "cn_tin";
      break;
    case "CY":
      taxIdType = "eu_vat";
      break;
    case "CO":
      taxIdType = "co_nit";
      break;
    case "KR":
      taxIdType = "kr_brn";
      break;
    case "CR":
      taxIdType = "cr_tin";
      break;
    case "HR":
      taxIdType = "eu_vat";
      break;
    case "DK":
      taxIdType = "eu_vat";
      break;
    case "EC":
      taxIdType = "ec_ruc";
      break;
    case "EG":
      taxIdType = "eg_tin";
      break;
    case "SV":
      taxIdType = "sv_nit";
      break;
    case "AE":
      taxIdType = "ae_trn";
      break;
    case "SK":
      taxIdType = "eu_vat";
      break;
    //TODO: Eslovenia tiene dos tipos de tax id, uno nacional y otro europeo. Por ahora usamos el nacional
    case "SI":
      taxIdType = "si_tin";
      break;
    //TODO: España tiene dos tipos de tax id, uno nacional y otro europeo. Por ahora usamos el nacional
    case "ES":
      taxIdType = "es_cif";
      break;
    case "US":
      taxIdType = "us_ein";
      break;
    case "EE":
      taxIdType = "eu_vat";
      break;
    case "PH":
      taxIdType = "ph_tin";
      break;
    case "FI":
      taxIdType = "eu_vat";
      break;
    case "FR":
      taxIdType = "eu_vat";
      break;
    case "GE":
      taxIdType = "ge_vat";
      break;
    case "GR":
      taxIdType = "eu_vat";
      break;
    case "HK":
      taxIdType = "hk_br";
      break;
    //TODO: Hungría tiene dos tipos de tax id, uno nacional y otro europeo. Por ahora usamos el nacional
    case "HU":
      taxIdType = "hu_tin";
      break;
    case "IN":
      taxIdType = "in_gst";
      break;
    case "ID":
      taxIdType = "id_npwp";
      break;
    case "IE":
      taxIdType = "eu_vat";
      break;
    case "IS":
      taxIdType = "is_vat";
      break;
    case "IL":
      taxIdType = "il_vat";
      break;
    case "IT":
      taxIdType = "eu_vat";
      break;
    //TODO: Japón tiene trs tipos de id, dos para empresas (no se la diferencia) y otro para empresas extrangeras en jaopón.
    //Utilizaremos el primero llamado "Hojin Bangou". El segundo se llama "Toroku Bangou"
    case "JP":
      taxIdType = "jp_cn";
      break;
    case "KE":
      taxIdType = "ke_pin";
      break;
    case "LV":
      taxIdType = "eu_vat";
      break;
    case "LI":
      taxIdType = "li_uid";
      break;
    case "LT":
      taxIdType = "eu_vat";
      break;
    case "LU":
      taxIdType = "eu_vat";
      break;
    //TODO: Malasia tiene tres tipos de tax id. Usaremos el primero
    case "MY":
      taxIdType = "my_frp";
      break;
    case "MT":
      taxIdType = "eu_vat";
      break;
    case "MX":
      taxIdType = "mx_rfc";
      break;
    case "NO":
      taxIdType = "no_vat";
      break;
    case "NZ":
      taxIdType = "nz_gst";
      break;
    case "NL":
      taxIdType = "eu_vat";
      break;
    case "PE":
      taxIdType = "pe_ruc";
      break;
    case "PL":
      taxIdType = "eu_vat";
      break;
    case "PT":
      taxIdType = "eu_vat";
      break;
    //TODO: Reino Unido tiene dos tipos de tax id, uno nacional y otro europeo. Por ahora usamos el nacional.
    //El europeo es para Irlanda del Norte
    case "GB":
      taxIdType = "gb_vat";
      break;
    case "CZ":
      taxIdType = "eu_vat";
      break;
    case "DO":
      taxIdType = "do_rcn";
      break;
    //TODO: Rumanía tiene dos tipos de tax id, uno nacional y otro europeo. Por ahora usamos el nacional
    case "RO":
      taxIdType = "ro_tin";
      break;
    //TODO: Rusia tiene dos tipos de tax id, el INN y el KPP. Por ahora usamos el INN
    case "RU":
      taxIdType = "ru_inn";
      break;
    case "RS":
      taxIdType = "rs_pib";
      break;
    //TODO: Singapur tiene dos tipos de tax id, uno de número de empresa y otro para un impuesto especial. USaremos el primero.
    case "SG":
      taxIdType = "sg_uen";
      break;
    case "ZA":
      taxIdType = "za_vat";
      break;
    case "SE":
      taxIdType = "eu_vat";
      break;
    case "CH":
      taxIdType = "ch_vat";
      break;
    case "TH":
      taxIdType = "th_vat";
      break;
    case "TW":
      taxIdType = "tw_vat";
      break;
    case "TR":
      taxIdType = "tr_tin";
      break;
    case "UA":
      taxIdType = "ua_vat";
      break;
    case "UY":
      taxIdType = "uy_ruc";
      break;
    case "VE":
      taxIdType = "ve_rif";
      break;
    case "VN":
      taxIdType = "vn_tin";
      break;
    default:
      taxIdType = "Unknown Country Code";
  }

  return taxIdType;
}
