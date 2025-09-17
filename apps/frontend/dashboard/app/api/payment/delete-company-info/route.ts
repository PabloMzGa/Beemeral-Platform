import { NextResponse, NextRequest } from "next/server";
import ValidateCurrentUserSession from "@/app/_modules/ValidateCurrentUserSession";
import { User, BeemeralUser } from "@prisma/client";
import { Stripe } from "stripe";

export async function DELETE(request: NextRequest) {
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

    const customerId = validatedUser.beemeralUser.stripeCustomerId;
    if (!customerId) {
      console.log("No customerId provided!");
      return NextResponse.json(
        { message: "No customerId provided!", success: false },
        { status: 400 }
      );
    }

    const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY!) as Stripe;

    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
    });

    const currentSubscription = subscriptions.data[0] as Stripe.Subscription;

    const paymentMethod = await stripe.paymentMethods.retrieve(
      currentSubscription.default_payment_method as string
    );

    const customerName = paymentMethod.billing_details.name as string;

    const taxId = await stripe.customers.listTaxIds(customerId);

    if (taxId.data.length === 0) {
      console.log("No tax IDs found!");
      return NextResponse.json(
        { message: "No tax IDs found!", success: true },
        { status: 200 }
      );
    }

    await stripe.customers.deleteTaxId(customerId, taxId.data[0].id as string);

    await stripe.customers.update(customerId, { name: customerName });

    return NextResponse.json(
      { message: "Success", success: true },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error: ", error);
    return NextResponse.json(
      { message: "Error!", success: false },
      { status: 500 }
    );
  }
}
