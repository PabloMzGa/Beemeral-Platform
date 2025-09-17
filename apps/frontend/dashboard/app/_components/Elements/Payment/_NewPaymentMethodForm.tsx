import React, { useState } from "react";
import {
  useStripe,
  useElements,
  PaymentElement,
  AddressElement,
} from "@stripe/react-stripe-js";
import axios from "axios";
import "./_PaymentStyles.css";

const stripe = require("stripe")(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
);

export default function NewPaymentMethodForm() {
  const stripe = useStripe();
  const elements = useElements();

  const [errorMessage, setErrorMessage] = useState("");
  const [stripeReady, setStripeReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formStep, setFormStep] = useState(0);

  const handleError = async (error: any) => {
    console.log("Error");
    console.log(error);
    if (error.type === "card_error") {
      setErrorMessage(error.message);
    }
    setLoading(false);
  };

  async function checkAddressFields() {
    const addressInfo = await elements?.getElement("address")?.getValue();
    return addressInfo?.complete;
  }

  async function ContinueForm() {
    let error = false;
    const isAddressComplete = await checkAddressFields();
    if (isAddressComplete === false) {
      error = true;
    }

    if (error) {
      return;
    }
    /*
    const addresContainer = document.getElementById("address-container");
    addresContainer?.classList.remove("move-address-right-anim");
    addresContainer?.classList.add("move-address-left-anim");

    const paymentContainer = document.getElementById("payment-container");
    paymentContainer?.classList.remove("move-payment-right-anim");
    paymentContainer?.classList.add("move-payment-left-anim");*/

    const formContainer = document.getElementById("stripeForm");
    formContainer?.classList.remove("move-form-right-anim-profile");
    formContainer?.classList.add("move-form-left-anim-profile");
    setFormStep(1);
  }

  function BackForm() {
    console.log("Back");
    /*
    const addresContainer = document.getElementById("address-container");
    addresContainer?.classList.remove("move-address-left-anim");
    addresContainer?.classList.add("move-address-right-anim");

    const paymentContainer = document.getElementById("payment-container");
    paymentContainer?.classList.remove("move-payment-left-anim");
    paymentContainer?.classList.add("move-payment-right-anim");*/

    const formContainer = document.getElementById("stripeForm");
    formContainer?.classList.remove("move-form-left-anim-profile");
    formContainer?.classList.add("move-form-right-anim-profile");
    setFormStep(0);
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    console.log("Handle Submit");
    try {
      console.log("Submit");
      // We don't want to let default form submission happen here,
      // which would refresh the page.
      event.preventDefault();
      setErrorMessage("");
      if (!stripe) {
        // Stripe.js hasn't yet loaded.
        // Make sure to disable form submission until Stripe.js has loaded.+
        //TODO: Handle error
        return;
      }

      setLoading(true);

      // Trigger form validation and wallet collection
      const { error: submitError } = await (elements && elements.submit
        ? elements.submit()
        : {});
      if (submitError) {
        handleError(submitError);
        return;
      }
      console.log("No error");

      const res = await axios.get("/api/payment/create-setup-intent");

      console.log(res.data.setupIntent);

      const clientSecret = await res.data.setupIntent.client_secret;
      const confirmIntent = stripe.confirmSetup;

      if (elements == null) {
        throw new Error("Elements is null");
      }
      const { error } = await confirmIntent({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/app/main_dashboard`,
        },
      });
      if (error) {
        console.log("Error: " + error);
      }

      setLoading(false);
      return;
    } catch (e: any) {
      console.log("Catch Error");
      console.log(e);
    }
    setLoading(false);
  };

  return (
    <form
      id="stripeForm"
      className="stripe-form"
      onSubmit={handleSubmit}
      style={{ display: "flex" }}
    >
      <div
        id="address-container"
        className="address-container"
        style={{ minWidth: "100%", height: formStep === 0 ? "100%" : "0" }}
      >
        <AddressElement
          options={{ mode: "billing" }}
          onReady={() => setStripeReady(true)}
        />
        {stripeReady ? (
          <div className="fade-in-anim">
            <button
              onClick={ContinueForm}
              type="button"
              className="continue-button"
            >
              Continue
            </button>
          </div>
        ) : null}
      </div>
      <div
        id="payment-container"
        className="payment-container"
        style={{ minWidth: "100%" }}
      >
        <div>
          <PaymentElement id="payement-element" />
          <p className="form-text-error" style={{ marginTop: "15px" }}>
            {errorMessage}
          </p>
        </div>
        <div>
          <button
            onClick={BackForm}
            className="back-button"
            type="button"
            disabled={!stripe || loading}
          >
            {"<"}
          </button>
          <button
            className="pay-button"
            type="submit"
            disabled={!stripe || loading}
          >
            Add Method
          </button>
        </div>
      </div>
    </form>
  );
}
