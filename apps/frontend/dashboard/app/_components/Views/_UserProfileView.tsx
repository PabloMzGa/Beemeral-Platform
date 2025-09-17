"use client";

import { useUserInfo } from "@/app/_modules/UserInfoProvider";
import {
  MailSVG,
  UserSVG,
  PlusSVG,
  X_SVG,
} from "@/app/_components/Elements/SVG/Icons";
import PaymentMethod from "@/app/_components/Elements/Payment/_PaymentMethod";
import "./_UserProfileView.css";
import axios from "axios";
import { Elements } from "@stripe/react-stripe-js";
import { StripeElementsOptions, loadStripe } from "@stripe/stripe-js";
import { useState, useEffect } from "react";
import NewPaymentMethodForm from "@/app/_components/Elements/Payment/_NewPaymentMethodForm";

export default function UserProfile({
  serverPaymentMethods,
  serverDefaultPaymentMethodId,
}: {
  serverPaymentMethods: any[];
  serverDefaultPaymentMethodId: string;
}) {
  const [paymentMethods, setPaymentMethods] = useState([] as any[]);
  const [paymentMethodOpen, setPaymentMethodOpen] = useState<string>("");
  const [defaultPaymentMethodId, setDefaultPaymentMethodId] =
    useState<string>("");

  const [isCompany, setIsCompany] = useState(false);
  const [companyInfo, setCompanyInfo] = useState({
    companyName: "",
    vatNumber: "",
  });

  const [removeCompanyLoading, setRemoveCompanyLoading] = useState(false);

  const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "",
    {
      locale: "en",
    }
  );
  const appearance: Appearance = {
    theme: "stripe",
    labels: "above",
    variables: {
      fontFamily: "Rubik, sans-serif",
      fontSizeBase: "16px",
      colorText: "black",
      colorTextSecondary: "#black",
      borderRadius: "5px",
      gridRowSpacing: "20px",
    },
    rules: {
      ".Label": {
        color: "black",
      },
    },
  };

  const options: StripeElementsOptions = {
    mode: "setup",
    appearance,
    currency: "eur",
  };

  useEffect(() => {
    getUserPaymentMethods();
    getUserCompanyInfo();
  }, []);

  async function getUserPaymentMethods() {
    if (serverPaymentMethods.length > 0) {
      setPaymentMethods(serverPaymentMethods);
    }
    if (serverDefaultPaymentMethodId !== "") {
      setDefaultPaymentMethodId(serverDefaultPaymentMethodId);
    }
  }

  async function getUserCompanyInfo() {
    const response = await axios.get("/api/payment/get-customer-company-info");
    if (response.data.companyInfo) {
      setCompanyInfo(response.data.companyInfo);
      setIsCompany(true);
    }
  }

  async function handleSetCompany(isCompany: boolean) {
    setRemoveCompanyLoading(true);
    setIsCompany(isCompany);
    if (!isCompany) {
      await axios.delete("/api/payment/delete-company-info");
      setCompanyInfo({ companyName: "", vatNumber: "" });
    }
    setRemoveCompanyLoading(false);
  }

  async function updatePaymentMethod(
    paymentMethodId: string,
    customerId: string,
    newData: any
  ) {
    const response = await axios.post("/api/payment/update-payment-method", {
      paymentMethodId,
      customerId,
      newData,
    });
    console.log(response);
  }

  return (
    <div className="profile-section">
      <h2 style={{ marginBottom: "10px" }}>Billing</h2>

      <Elements stripe={stripePromise} options={options}>
        {paymentMethods.map((paymentMethod) => (
          <PaymentMethod
            key={paymentMethod.id}
            paymentMethod={paymentMethod}
            updatePaymentMethod={updatePaymentMethod}
            setPaymentMethodOpen={setPaymentMethodOpen}
            isOpen={paymentMethodOpen === paymentMethod.id}
            isDefaultMethod={defaultPaymentMethodId === paymentMethod.id}
            setDefaultPaymentMethod={setDefaultPaymentMethodId}
            setPaymentMethods={setPaymentMethods}
          />
        ))}
        <div className="payment-method-add-button">
          <div
            style={{
              border: "5px solid inline transparent",
              cursor: paymentMethodOpen === "new" ? "default" : "pointer",
              pointerEvents: paymentMethodOpen === "new" ? "none" : "auto",
            }}
            onClick={() => {
              if (paymentMethodOpen !== "new") {
                setPaymentMethodOpen("new");
              }
            }}
            className="payment-method-preview-container"
          >
            <p>Add Payment Method</p>
            {paymentMethodOpen === "new" ? (
              <button
                style={{ border: "none", padding: "0", marginBottom: "-5px", marginRight: "5px"}}
                onClick={() => {
                  console.log("clicked2");
                  setPaymentMethodOpen("");
                }}
              >
                <X_SVG sizeMultiplier={0.21} color="black" />
              </button>
            ) : (
              <PlusSVG sizeMultiplier={0.04} color="black" />
            )}
          </div>

          {paymentMethodOpen === "new" && (
            <div
              style={{
                padding: "0 30px",
                paddingBottom: "20px",
                overflow: "hidden",
              }}
            >
              <NewPaymentMethodForm />
            </div>
          )}
        </div>
      </Elements>
      <CompanyInfo
        isCompany={isCompany}
        handleSetCompany={handleSetCompany}
        companyInfo={companyInfo}
        removeCompanyLoading={removeCompanyLoading}
      />
    </div>
  );
}

function CompanyInfo({
  isCompany,
  handleSetCompany,
  companyInfo,
  removeCompanyLoading,
}: {
  isCompany: boolean;
  handleSetCompany: Function;
  companyInfo: { companyName: string; vatNumber: string };
  removeCompanyLoading: boolean;
}) {
  const [companyNameError, setCompanyNameError] = useState(false);
  const [vatNumberError, setVatNumberError] = useState(0);
  const [companyName, setCompanyName] = useState("");
  const [vatNumber, setVatNumber] = useState("");
  const [companyInfoUpdated, setCompanyInfoUpdated] = useState(false);

  useEffect(() => {
    if (isCompany) {
      setCompanyName(companyInfo.companyName);
      setVatNumber(companyInfo.vatNumber);
    }
  }, []);

  async function updateCompanyInfo() {
    let comapnyErrorControl = false;
    let vatErrorControl = 0;
    if (companyName == "") {
      setCompanyNameError(true);
      comapnyErrorControl = true;
    }
    if (vatNumber == "") {
      setVatNumberError(1);
      vatErrorControl = 1;
    }
    if (comapnyErrorControl || vatErrorControl > 0) {
      return;
    }

    const response = await axios.post("/api/payment/set-company-info", {
      companyName,
      vatNumber,
    });

    if (response.data.invalidVat) {
      setVatNumberError(2);
      return;
    }

    setCompanyInfoUpdated(true);
  }

  return (
    <div className="is-company-container">
      <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
        <input
          type="checkbox"
          id="company-checkbox" // Add an id to the checkbox input
          disabled={removeCompanyLoading}
          checked={isCompany}
          onChange={() => {
            handleSetCompany(!isCompany);
            setCompanyNameError(false);
            setCompanyName("");
            setVatNumberError(0);
            setVatNumber("");
          }}
        />
        <label
          style={{ color: "black", fontSize: "16px" }}
          htmlFor="company-checkbox"
        >
          {" "}
          I am a company
        </label>
      </div>
      {isCompany ? (
        <div>
          <div
            style={{
              display: "grid",
              gap: "20px",
              gridTemplateColumns: "1.2fr 0.5fr 1fr",
              marginTop: "20px",
            }}
          >
            <div style={{ display: "grid" }}>
              <label htmlFor="company-name-input">Company Name</label>
              <input
                id="company-name-input"
                type="text"
                className="input-form-profile"
                value={companyName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setCompanyName(e.target.value);
                  setCompanyNameError(false);
                }}
              />

              <label className="form-text-error" style={{ minHeight: "21px" }}>
                {companyNameError && "This field is incomplete."}
              </label>
            </div>
            <div style={{ display: "grid" }}>
              <label htmlFor="VAT-input">VAT Number</label>
              <input
                id="VAT-input"
                type="text"
                className="input-form-profile"
                value={vatNumber}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setVatNumber(e.target.value);
                  setVatNumberError(0);
                }}
              ></input>
              <label className="form-text-error" style={{ minHeight: "21px" }}>
                {vatNumberError == 1 && "This field is incomplete."}
                {vatNumberError == 2 && "Invalid VAT Number."}
              </label>
            </div>
            <div
              style={{
                display: "grid",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                marginTop: "10px",
              }}
            >
              <button
                className="is-company-container-button"
                onClick={updateCompanyInfo}
              >
                Set Company Info
              </button>
              <div style={{ minHeight: "20px" }}>
                {companyInfoUpdated && (
                  <p style={{ fontSize: "14px", color: "green" }}>Success!</p>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

type Appearance = {
  theme?: "night" | "stripe" | "flat";
  labels?: "above" | "floating" | undefined;
  variables?: {
    fontFamily?: string;
    fontSizeBase?: string;
    spacingUnit?: string;
    borderRadius?: string;
    colorPrimary?: string;
    colorBackground?: string;
    colorText?: string;
    colorDanger?: string;

    fontSmooth?: "always" | "never" | "auto";
    fontVariantLigatures?:
      | "normal"
      | "none"
      | "common-ligatures"
      | "no-common-ligatures"
      | "discretionary-ligatures"
      | "no-discretionary-ligatures"
      | "historical-ligatures"
      | "no-historical-ligatures"
      | "contextual"
      | "no-contextual";
    fontVariationSeettings?: string;
    fontWeightLight?: string;
    fontWeightNormal?: string;
    fontWeightMedium?: string;
    fontWeightBold?: string;
    fontLineHeight?: string;
    fontSizeXL?: string;
    fontSizeLg?: string;
    fontSizeSm?: string;
    fontSizeXs?: string;
    fontSize3Xs?: string;
    logoColor?: "light" | "dark";
    tabLogoColor?: "light" | "dark";
    backLogoColor?: "light" | "dark";
    colorSuccess?: string;
    colorWarning?: string;
    accesibleColorOnColorPrimary?: string;
    accesibleColorOnColorBackground?: string;
    accesibleColorOnColorSuccess?: string;
    accesibleColorOnColorDanger?: string;
    accesibleColorOnColorWarning?: string;
    colorTextSecondary?: string;
    colorTextPlaceholder?: string;
    iconColor?: string;
    iconHoverColor?: string;
    iconCardErrorColor?: string;
    iconCardCvcColor?: string;
    iconCardCvcColorError?: string;
    iconCheckmarkColor?: string;
    iconChevronDownColor?: string;
    iconChevronDownHoverColor?: string;
    iconCloseColor?: string;
    iconCloseHoverColor?: string;
    iconLoadingIndicatorColor?: string;
    iconMenuColor?: string;
    iconMenuHoverColor?: string;
    iconMenuOpenedColor?: string;
    iconPasscodeDeviceColor?: string;
    iconPasscodeDeviceHoverColor?: string;
    iconPasscodeDeviceNotificationColor?: string;
    iconRedirectColor?: string;
    tabIconColor?: string;
    tabIconHoverColor?: string;
    tabIconSelectedColor?: string;
    tabIcconMoreColor?: string;
    tabIconMoreHoverColor?: string;
    accordionItemSpacing?: string;
    gridColumnSpacing?: string;
    gridRowSpacing?: string;
    pickerItemSpacing?: string;
    tabSpacing?: string;
  };
  rules?: {};
};
