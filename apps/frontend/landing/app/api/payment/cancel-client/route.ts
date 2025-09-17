import { NextResponse, NextRequest } from "next/server";
import ValidateCurrentUserSession from "@/app/_utils/ValidateCurrentUserSession";
import prisma from "@/app/_providers/PrismaClientProvider";
import { User, BeemeralUser } from "@prisma/client";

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
    const customerId = reqBody.customerId;

    const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY!);

    const deletedCustomer = await stripe.customers.del(customerId);

    await prisma.beemeralUser.update({
      where: {
        id: validatedUser.beemeralUser.id,
      },
      data: {
        stripeCustomerId: null,
      },
    });

    console.log("Customer deleted: " + deletedCustomer.id);
    return NextResponse.json(
      { message: "OK", success: true, customerId: deletedCustomer.id },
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
