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

    const reqBody = await request.json();
    const paymentMethodId = reqBody.paymentMethodId;

    if (!paymentMethodId) {
      console.log("No paymentMethodId provided!");
      return NextResponse.json(
        { message: "No paymentMethodId provided!", success: false },
        { status: 400 }
      );
    }
    const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY!) as Stripe;

    // TODO: We should do a check to make sure, just in case, that it's not the last payment method to delete.

    await stripe.paymentMethods.detach(paymentMethodId);

    console.log(
      "Payment method removed successfully! (ID: ",
      paymentMethodId,
      ")"
    );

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
