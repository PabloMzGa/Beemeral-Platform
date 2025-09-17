import { NextRequest, NextResponse } from "next/server";
import ValidateCurrentUserSession from "@/app/_utils/ValidateCurrentUserSession";
import { User, BeemeralUser, Role } from "@prisma/client";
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
    const promotionCode = reqBody.promotionCode;
    const plan = reqBody.plan;

    
    const trialPeriodDays = validatedUser.role == Role.NEW_USER_WITH_USERNAME  ? 14 : 0; 
    let priceId;
    switch (plan) {
      case 1:
        priceId = process.env.STRIPE_INDIE_PRICE_ID;
        break;
      case 2:
        priceId = process.env.STRIPE_PRO_PRICE_ID;
        break;
      case 3:
        priceId = process.env.STRIPE_ADVANCED_PRICE_ID;
        break;

      case undefined:
        console.log("Plan not provided!");
        return NextResponse.json(
          { message: "Plan not provided!", success: false },
          { status: 400 }
        );
    }

    if (priceId === undefined || customerId === undefined) {
      console.log("Missing parameters!");
      return NextResponse.json(
        {
          message: "Missing parameters!",
          success: false,
          customerId: customerId,
        },
        { status: 400 }
      );
    }

    const existingSubscriptions = await stripe.subscriptions.list({
      customer: customerId,
    });

    // Check if an active subscription already exists
    if (existingSubscriptions.data.length > 0) {
      console.log("Active subscription already exists!");
      return NextResponse.json(
        { message: "Active subscription already exists!", success: false },
        { status: 400 }
      );
    }

    let subscriptionOptions: Stripe.SubscriptionCreateParams = {
      customer: customerId,
      items: [
        {
          price: priceId,
        },
      ],
      trial_period_days: trialPeriodDays,
      payment_behavior: "default_incomplete",
      payment_settings: { save_default_payment_method: "on_subscription" },
      expand: ["latest_invoice.payment_intent", "pending_setup_intent"],
    };

    if (promotionCode !== "") {

      const promotionCodeIdObj = await stripe.promotionCodes.list({
        code: promotionCode,
      });

      if (promotionCodeIdObj.data.length == 0) {
        return NextResponse.json(
          { promotionError: true, success: false, customerId: customerId },
          { status: 400 }
        );
      }
      subscriptionOptions.promotion_code = promotionCodeIdObj.data[0].id;
    }

    const subscription = (await stripe.subscriptions.create(
      subscriptionOptions
    )) as Stripe.Subscription;

    if (subscription.pending_setup_intent !== null) {
      if (typeof subscription.pending_setup_intent === "string") {
        return NextResponse.json({
          type: "setup",
          clientSecret: subscription.pending_setup_intent,
          subscriptionId: subscription.id,
        });
      } else {
        return NextResponse.json({
          type: "setup",
          clientSecret: subscription.pending_setup_intent.client_secret,
          subscriptionId: subscription.id,
        });
      }
    } else {
      const lastestInvoice = subscription.latest_invoice as Stripe.Invoice;
      const paymentIntent =
        lastestInvoice.payment_intent as Stripe.PaymentIntent;
      const clientSecret = paymentIntent.client_secret;

      return NextResponse.json({
        type: "payment",
        clientSecret: clientSecret,
        subscriptionId: subscription.id,
      });
    }
  } catch (error: any) {
    console.log("Error: ", error.message);

    if (error.raw.code == "resource_missing") {
      if (error.raw.param == "customer") {
        return NextResponse.json(
          { customerError: true, success: false, customerId: customerId },
          { status: 400 }
        );
      } else if (error.raw.param == "promotion_code") {
        return NextResponse.json(
          { promotionError: true, success: false, customerId: customerId },
          { status: 400 }
        );
      }
    }
    return NextResponse.json(
      { message: error.message, success: false },
      { status: 400 }
    );
  }
}

