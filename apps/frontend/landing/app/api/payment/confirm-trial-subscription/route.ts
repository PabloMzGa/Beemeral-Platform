import { NextResponse, NextRequest } from "next/server";
import ValidateCurrentUserSession from "@/app/_utils/ValidateCurrentUserSession";
import prisma from "@/app/_providers/PrismaClientProvider";
import { User, BeemeralUser, Role } from "@prisma/client";

export async function POST(request: NextRequest) {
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
    const setupIntentId = reqBody.setupIntentId;
    const setupIntentClientSecret = reqBody.setupIntentClientSecret;
    const customerId = validatedUser.beemeralUser.stripeCustomerId;
    const subscriptionId = reqBody.subscriptionId;

    const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY!);


    const setupIntent = await stripe.setupIntents.retrieve(setupIntentId);


    if (setupIntent.client_secret !== setupIntentClientSecret) {
      console.log("Client secret does not match!");
      return NextResponse.json(
        { message: "Client secret does not match!", success: false },
        { status: 401 }
      );
    }

    if (setupIntent.status !== "succeeded") {
      console.log("PaymentIntent not succeeded!");
      return NextResponse.json(
        { message: "PaymentIntent not succeeded!", success: false },
        { status: 401 }
      );
    }

    const subscription = await stripe.subscriptions.retrieve(
      subscriptionId
    );
    
    console.log("Setup intent customer: " + setupIntent.customer);
    console.log("subscription customer: " + subscription.customer);
    console.log("Beemeral customer: " + customerId);
    if (
      setupIntent.customer !== customerId ||
      setupIntent.customer !== subscription.customer ||
      customerId !== subscription.customer
    ) {
      console.log("Customer ID does not match!");

      return NextResponse.json(
        { message: "Customer ID does not match!", success: false },
        { status: 401 }
      );
    }

    let plan = 0;
    switch (subscription.plan.id) {
      case process.env.STRIPE_INDIE_PRICE_ID:
        plan = 1;
        break;
      case process.env.STRIPE_PRO_PRICE_ID:
        plan = 2;
        break;
      case process.env.STRIPE_ADVANCED_PRICE_ID:
        plan = 3;
        break;

      default:
        console.log("Plan not found!");
        return NextResponse.json(
          { message: "Plan not found!", success: false },
          { status: 401 }
        );
    }

    await prisma.beemeralUser.update({
      where: {
        id: validatedUser.beemeralUser.id,
      },
      data: {
        tier: plan,
      },
    });

    await prisma.user.update({
      where: {
        id: validatedUser.id,
      },
      data: {
        role: Role.ACTIVE_USER,
      },
    });

    console.log("Subscription confirmed!");
    return NextResponse.json({ message: "Subscription confirmed!", success: true }, {status: 200});
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Error validating subscription!", success: false },
      { status: 500 }
    );
  }
}
