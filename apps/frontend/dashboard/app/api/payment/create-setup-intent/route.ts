import { NextRequest, NextResponse } from "next/server";
import ValidateCurrentUserSession from "@/app/_modules/ValidateCurrentUserSession";
import { User, BeemeralUser } from "@prisma/client";

export async function GET(request: NextRequest) {
  const validatedUser = (await ValidateCurrentUserSession()) as User & {
    beemeralUser?: BeemeralUser;
  };

  if (!validatedUser || !validatedUser.beemeralUser) {
    return NextResponse.json(
      { message: "Not signed in!", success: false },
      { status: 403 }
    );
  }
  const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY!);

  const customerId = validatedUser.beemeralUser.stripeCustomerId;

  if (!customerId) {
    console.log("User has no Stripe Customer ID!");
    return NextResponse.json(
      { message: "User has no Stripe Customer ID!", success: false },
      { status: 401 }
    );
  }

  try {
    const setupIntent = await stripe.setupIntents.create({
      customer: customerId,
    });

    console.log(setupIntent);

    return NextResponse.json(
      {
        message: "Setup Intent Created",
        setupIntent: setupIntent,
        success: true,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Error creating Setup Intent", success: false },
      { status: 400 }
    );
  }
}
