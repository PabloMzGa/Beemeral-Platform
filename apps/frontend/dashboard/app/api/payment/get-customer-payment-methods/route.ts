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

    const paymentMethods = await stripe.paymentMethods.list({
      customer: validatedUser.beemeralUser.stripeCustomerId ?? undefined,
      type: "card",
    });

    const existingSubscriptions = await stripe.subscriptions.list({
      customer: validatedUser.beemeralUser.stripeCustomerId ?? undefined,
    });

    // TODO: Add checks to ensure there's no more than one active, etc.

    return NextResponse.json(
      {
        paymentMethods: paymentMethods.data,
        defaultPaymentMethodId:
          existingSubscriptions.data[0].default_payment_method,
        success: true,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Error!", success: false },
      { status: 500 }
    );
  }
}
