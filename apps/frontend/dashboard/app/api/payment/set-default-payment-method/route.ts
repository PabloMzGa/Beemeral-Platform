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

    if (!paymentMethodId) {
      console.log("Payment Method Id Missing!");
      return NextResponse.json(
        { message: "Payment Method Id Missing!", success: false },
        { status: 400 }
      );
    }

    const paymentMethod = (await stripe.paymentMethods.retrieve(
      paymentMethodId
    )) as Stripe.PaymentMethod;

    const existingSubscriptions = await stripe.subscriptions.list({
      customer: validatedUser.beemeralUser.stripeCustomerId || "",
    });

    // TODO: Add checks to ensure there's no more than one active, etc.
    // TODO: It would be better to assign this to the customer instead of the subscription.
    // But for that we need to have the default payment method of the subscription empty
    // so it falls back to the customer's method

    await stripe.subscriptions.update(existingSubscriptions.data[0].id, {
      default_payment_method: paymentMethodId,
    });

    const taxIds = await stripe.customers.listTaxIds(customerId);

    // TODO: We should add a check to only have one TaxId while we don't allow multiple ones

    if (taxIds.data.length == 0) {
      await stripe.customers.update(customerId, {
        address: {
          city: paymentMethod.billing_details?.address?.city ?? undefined,
          country: paymentMethod.billing_details?.address?.country ?? undefined,
          line1: paymentMethod.billing_details?.address?.line1 ?? undefined,
          line2: paymentMethod.billing_details?.address?.line2 ?? undefined,
          postal_code:
            paymentMethod.billing_details?.address?.postal_code ?? undefined,
          state: paymentMethod.billing_details?.address?.state ?? undefined,
        },
        name: paymentMethod.billing_details.name ?? undefined,
      });
    } else {
      // If it has TaxID we don't change its name because that depends on its Tax Id configuration
      await stripe.customers.update(customerId, {
        address: {
          city: paymentMethod.billing_details?.address?.city ?? undefined,
          country: paymentMethod.billing_details?.address?.country ?? undefined,
          line1: paymentMethod.billing_details?.address?.line1 ?? undefined,
          line2: paymentMethod.billing_details?.address?.line2 ?? undefined,
          postal_code:
            paymentMethod.billing_details?.address?.postal_code ?? undefined,
          state: paymentMethod.billing_details?.address?.state ?? undefined,
        },
      });
    }

    return NextResponse.json(
      { message: "Success!", success: true },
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
