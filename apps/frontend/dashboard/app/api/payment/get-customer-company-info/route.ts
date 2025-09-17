import { NextRequest, NextResponse } from "next/server";
import ValidateCurrentUserSession from "@/app/_modules/ValidateCurrentUserSession";
import { User, BeemeralUser } from "@prisma/client";
import { Stripe } from "stripe";

export async function GET(request: NextRequest) {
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
    const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY!) as Stripe;

    const customerId = validatedUser.beemeralUser.stripeCustomerId;

    if (!customerId) {
      console.log("User has no Stripe Customer ID!");
      return NextResponse.json(
        { message: "User has no Stripe Customer ID!", success: false },
        { status: 401 }
      );
    }

    const customer = (await stripe.customers.retrieve(
      validatedUser.beemeralUser.stripeCustomerId ?? ""
    )) as Stripe.Customer;

    const taxIds = (await stripe.customers.listTaxIds(
      customerId
    )) as Stripe.ApiList<Stripe.TaxId>;

    if (taxIds.data.length === 0) {
      console.log("No tax IDs found!");
      return NextResponse.json(
        { message: "No tax IDs found!", success: true },
        { status: 200 }
      );
    }

    const companyInfo = {
      companyName: customer.name,
      vatNumber: taxIds.data[0]?.value,
    };

    return NextResponse.json({ companyInfo, success: true }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Error!", success: false },
      { status: 500 }
    );
  }
}
