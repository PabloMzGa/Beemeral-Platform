import { NextRequest, NextResponse } from "next/server";
import ValidateCurrentUserSession from "@/app/_modules/ValidateCurrentUserSession";
import { User, BeemeralUser } from "@prisma/client";
import { Stripe } from "stripe";

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY!) as Stripe;

export async function POST(request: NextRequest) {
  const validatedUser = await ValidateCurrentUserSession() as User & {
    beemeralUser?: BeemeralUser;
  };

  if (!validatedUser || !validatedUser.beemeralUser) {
    return NextResponse.json(
      { message: "Not signed in!", success: false },
      { status: 403 }
    );
  }

  const customerId = validatedUser.beemeralUser.stripeCustomerId;

  if (!customerId) {
    console.log("User has no Stripe Customer ID!");
    return NextResponse.json(
      { message: "User has no Stripe Customer ID!", success: false },
      { status: 401 }
    );
  }
  try {
    const reqBody = await request.json();
    const companyName = reqBody.companyName;
    const vatNumber = reqBody.vatNumber;

    if (!companyName || !vatNumber) {
      console.log("No company info provided!");
      return NextResponse.json(
        { message: "No company info provided!", success: false },
        { status: 400 }
      );
    }

    const taxIds = await stripe.customers.listTaxIds(customerId);

    if (taxIds && taxIds.data.length > 0) {
      //Si ya tiene un tax id, lo borramos
      console.log("Deleting tax id");
      await stripe.customers.deleteTaxId(
        customerId,
        taxIds.data[0].id
      );
    }

    const customer = (await stripe.customers.retrieve(
      customerId
    )) as Stripe.Customer;

    const countryCode = customer.address?.country as string;

    const taxIdType = GetTaxIdType(
      countryCode
    ) as Stripe.TaxIdCreateParams.Type;

    await stripe.customers.createTaxId(customerId, {
      type: taxIdType,
      value: vatNumber,
    });

    await stripe.customers.update(customerId, { name: companyName });

    return NextResponse.json(
      { message: "Success!", success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);

    if ((error as any).raw?.code === "tax_id_invalid") {
      return NextResponse.json(
        { message: "Invalid VAT Number!", invalidVat: true, success: true },
        { status: 200 }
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
    // TODO: Australia has two types of tax id, one for company number and another for tax office reference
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
    // TODO: Brazil has two types of tax id, one for companies and another for individuals.
    // In principle we're only going to use the one for companies
    case "BR":
      taxIdType = "br_cnpj";
      break;
    case "BG":
      taxIdType = "bg_uic";
      break;
    // TODO: Canada has tons of tax id types, including one for each region. For now we use this one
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
    // TODO: Slovenia has two types of tax id, one national and another European. For now we use the national one
    case "SI":
      taxIdType = "si_tin";
      break;
    // TODO: Spain has two types of tax id, one national and another European. For now we use the national one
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
    // TODO: Hungary has two types of tax id, one national and another European. For now we use the national one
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
    // TODO: Japan has three types of id, two for companies (I don't know the difference) and another for foreign companies in Japan.
    // We'll use the first one called "Hojin Bangou". The second one is called "Toroku Bangou"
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
    // TODO: Romania has two types of tax id, one national and another European. For now we use the national one
    case "RO":
      taxIdType = "ro_tin";
      break;
    // TODO: Russia has two types of tax id, the INN and the KPP. For now we use the INN
    case "RU":
      taxIdType = "ru_inn";
      break;
    case "RS":
      taxIdType = "rs_pib";
      break;
    // TODO: Singapore has two types of tax id, one for company number and another for a special tax. We'll use the first one.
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
