import { NextRequest, NextResponse } from "next/server";
import ValidateCurrentUserSession from "@/app/_modules/ValidateCurrentUserSession";
import { User, BeemeralUser } from "@prisma/client";
import { Stripe } from "stripe";

export async function POST(request: NextRequest) {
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

  try {
    const reqBody = await request.json();
    const paymentMethodId = reqBody.paymentMethodId;
    const newData = reqBody.newData;
    const paymentCustomerId = reqBody.customerId;

    if (paymentCustomerId !== customerId) {
      console.log("User not authorized to update payment method");
      return NextResponse.json(
        {
          message: "User not authorized to update payment method",
          success: false,
        },
        { status: 401 }
      );
    }

    // Update the payment method

    await stripe.paymentMethods.update(paymentMethodId, newData);

    return NextResponse.json(
      { message: "Payment method updated", success: true },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Error updating payment method", success: false },
      { status: 400 }
    );
  }
}
