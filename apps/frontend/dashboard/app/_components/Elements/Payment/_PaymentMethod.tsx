"use-client";

import type { PaymentMethod } from "@stripe/stripe-js";

import "./_PaymentStyles.css";
import { useElements, AddressElement } from "@stripe/react-stripe-js";
import { X_SVG } from "@/app/_components/Elements/SVG/Icons";
import axios from "axios";

export default function PaymentMethod({
  paymentMethod,
  updatePaymentMethod,
  setPaymentMethodOpen,
  setDefaultPaymentMethod,
  setPaymentMethods,
  isOpen,
  isDefaultMethod,
}: {
  paymentMethod: PaymentMethod;
  updatePaymentMethod: Function;
  setPaymentMethodOpen: Function;
  setDefaultPaymentMethod: Function;
  setPaymentMethods: Function;
  isOpen: boolean;
  isDefaultMethod: boolean;
}) {
  const elements = useElements();

  async function handleUpdateAddress() {
    const address = await elements?.getElement("address")?.getValue();
    if (address && address.complete) {
      const addressValue = address.value;

      // Comprobams que la dirección no sea la misma que la que ya tenemos
      if (
        paymentMethod.billing_details?.name !== addressValue.name ||
        paymentMethod.billing_details?.address?.line1 !==
          addressValue.address.line1 ||
        paymentMethod.billing_details?.address?.line2 !==
          addressValue.address.line2 ||
        paymentMethod.billing_details?.address?.city !==
          addressValue.address.city ||
        paymentMethod.billing_details?.address?.state !==
          addressValue.address.state ||
        paymentMethod.billing_details?.address?.postal_code !==
          addressValue.address.postal_code ||
        paymentMethod.billing_details?.address?.country !==
          addressValue.address.country
      ) {
        console.log("La dirección es distinta, se procede a actualizar");
        const newData = {
          billing_details: {
            name: addressValue.name,
            address: {
              line1: addressValue.address.line1,
              line2: addressValue.address.line2,
              city: addressValue.address.city,
              state: addressValue.address.state,
              postal_code: addressValue.address.postal_code,
              country: addressValue.address.country,
            },
          },
        };

        try {
          await updatePaymentMethod(
            paymentMethod.id,
            paymentMethod.customer,
            newData
          );
        } catch (error) {
          console.log(error);
        }
      } else {
        console.log("La dirección es la misma, no se procede a actualizar");
      }
    }
  }

  async function handleSetDefaultMethod() {
    axios.post("/api/payment/set-default-payment-method", {
      paymentMethodId: paymentMethod.id,
    });

    setDefaultPaymentMethod(paymentMethod.id);
  }

  async function handleRemovePaymentMethod() {
    await axios.delete("/api/payment/remove-payment-method", {
      data: {
        paymentMethodId: paymentMethod.id,
      },
    });

    setPaymentMethodOpen("");

    setPaymentMethods((prev: PaymentMethod[]) =>
      prev.filter((method) => method.id !== paymentMethod.id)
    );
  }

  return (
    <div className="payment-method-container">
      <div className="payment-method-preview-container">
        <div style={{ display: "flex", alignItems: "center" }}>
          {paymentMethod.card?.brand === "visa" ? (
            <img src="/img/payment_methods_icons/visa_icon.png" />
          ) : paymentMethod.card?.brand === "mastercard" ? (
            <img src="/img/payment_methods_icons/mastercard_icon.png" />
          ) : null}
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <p>**** **** **** {paymentMethod.card?.last4}</p>
            {isDefaultMethod && (
              <p style={{ fontSize: "12px", color: "green" }}>Default method</p>
            )}
          </div>
        </div>
        {!isOpen && (
          <div style={{display: "flex", gap: "10px"}}>
            {!isDefaultMethod && (
              <button
                onClick={() => handleSetDefaultMethod()}
                className="dark-button"
              >
                Set as default
              </button>
            )}

            <button
              onClick={() => setPaymentMethodOpen(paymentMethod.id)}
              className="dark-button"
            >
              Update
            </button>
          </div>
        )}

        {isOpen && (
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            {!isDefaultMethod && (
            <button
              onClick={() => {
                handleRemovePaymentMethod();
              }}
              className="danger-element"
            >
              Remove payment method
            </button>
            )}

            <button
              onClick={() => {
                handleUpdateAddress();
              }}
              className="dark-button"
            >
              Save
            </button>

            <div
              onClick={() => setPaymentMethodOpen("")}
              style={{
                marginLeft: "20px",
                cursor: "pointer",
                alignSelf: "flex-start",
              }}
            >
              <X_SVG sizeMultiplier={0.17} color="black" />
            </div>
          </div>
        )}
      </div>

      {isOpen && (
        <div style={{ padding: "0 30px", paddingBottom: "20px" }}>
          <AddressElement
            options={{
              mode: "billing",
              defaultValues: {
                name: paymentMethod.billing_details?.name,
                address: {
                  line1: paymentMethod.billing_details?.address?.line1,
                  line2: paymentMethod.billing_details?.address?.line2,
                  city: paymentMethod.billing_details?.address?.city,
                  state: paymentMethod.billing_details?.address?.state,
                  postal_code:
                    paymentMethod.billing_details?.address?.postal_code,
                  country:
                    paymentMethod.billing_details?.address?.country ?? "",
                },
              },
            }}
          />
        </div>
      )}
    </div>
  );
}
