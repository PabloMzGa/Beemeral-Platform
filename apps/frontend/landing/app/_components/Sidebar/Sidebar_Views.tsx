"use client";

import SidebarButton from "./Sidebar_Button";
import { useState, useEffect, useRef } from "react";

import { signIn, useSession } from "next-auth/react";

import {
  AddressElement,
  PaymentElement,
  useElements,
} from "@stripe/react-stripe-js";

import { Role, BeemeralUser } from "@prisma/client";

import axios from "axios";
import { Button, Divider } from "@mantine/core";
import {
  IconPhoto,
  IconDownload,
  IconArrowRight,
  IconMail,
  IconBrandGoogle,
  IconBrandGoogleFilled,
} from "@tabler/icons-react";

//TODO: Mover esto al Global
import "./_CheckoutForm.css";

type Session = {
  user: {
    id?: string;
    name?: string;
    email?: string;
    emailVerified?: Date;
    image?: string;
    role: Role;
  };
  expires: string;
};

export function SidebarLoginButtons({
  goToNextStep,
  assignedStep,
  selectedView,
}: {
  goToNextStep: (selectedView: number) => void;
  assignedStep: number;
  selectedView: number;
}) {
  const session = useSession() as { data: Session | null };

  function handleClickEmail() {
    if (selectedView == assignedStep) {
      if (session.data?.user?.role == Role.NEW_USER_WITH_USERNAME) {
        goToNextStep(3);
      }
      goToNextStep(1);
    }
  }

  const popupCenter = (
    url: string | URL | undefined,
    title: string | undefined
  ) => {
    const dualScreenLeft = window.screenLeft ?? window.screenX;
    const dualScreenTop = window.screenTop ?? window.screenY;

    const width =
      window.innerWidth ?? document.documentElement.clientWidth ?? screen.width;

    const height =
      window.innerHeight ??
      document.documentElement.clientHeight ??
      screen.height;

    const systemZoom = width / window.screen.availWidth;

    const left = (width - 500) / 2 / systemZoom + dualScreenLeft;
    const top = (height - 550) / 2 / systemZoom + dualScreenTop;

    const newWindow = window.open(
      url,
      title,
      `width=${500 / systemZoom},height=${
        550 / systemZoom
      },top=${top},left=${left}`
    );

    newWindow?.focus();
  };

  async function handleClickGoogle() {
    if (selectedView == assignedStep) {
      popupCenter("/google_sigin", "Google Sign In");
    }
  }

  return (
    <div className="sidebar-view-container">
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <SidebarButton
          onClick={handleClickEmail}
          text="Continue with E-mail"
          icon={<IconMail size={20} />}
        />
        <SidebarButton
          onClick={handleClickGoogle}
          text="Continue with Google"
          icon={<IconBrandGoogleFilled size={20} />}
        />
      </div>
    </div>
  );
}

export function SidebarEmailInput({
  goToNextStep,
  assignedStep,
  selectedView,
  inputEmail,
  setInputEmail,
}: {
  goToNextStep: (selectedView: number) => void;
  assignedStep: number;
  selectedView: number;
  inputEmail: string;
  setInputEmail: (email: string) => void;
}) {
  const [isEmailValid, setIsEmailValid] = useState(false);

  function handleChange(value: string) {
    setInputEmail(value);
    CheckValidEmail(value);
  }

  async function handleClick() {
    if (selectedView == assignedStep) {
      await signIn("email", {
        email: inputEmail,
        redirect: false,
        callbackUrl: `${window.location.origin}/email_login_success`,
      });

      goToNextStep(2);
    }
  }

  //Función que valida el correo
  function CheckValidEmail(email: string) {
    let re =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (re.test(email)) {
      setIsEmailValid(true);
    } else {
      setIsEmailValid(false);
    }
  }

  useEffect(() => CheckValidEmail(inputEmail));

  return (
    <div className="sidebar-view-container">
      <div>
        <h1 style={{ fontSize: "24px" }}>Create an account</h1>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            width: "350px",
            marginBottom: "20px",
          }}
        >
          <label htmlFor="email">Email</label>
          <input
            type="email"
            value={inputEmail}
            onChange={(e) => handleChange(e.target.value)}
            id="email"
          ></input>
        </div>

        <SidebarButton
          onClick={handleClick}
          text="Continue with E-mail"
          icon={<IconMail size={20} />}
          disabled={!isEmailValid}
        />
      </div>
    </div>
  );
}

export function SidebarEmailVerification({
  enterPlanInfoAndGoToNextStep,
  assignedStep,
  selectedView,
  inputEmail,
}: {
  enterPlanInfoAndGoToNextStep: (
    selectedView: number,
    animatePlanInfo: boolean
  ) => void;
  goToPreviousStep: (selectedView: number) => Promise<void>;
  assignedStep: number;

  selectedView: number;
  inputEmail: string;
}) {
  const [timeLeft, setTimeLeft] = useState(2);
  const [restartTrigger, setRestartTrigger] = useState(false);
  //TODO: esto se tiene que controlar mediante next-auth y el sistema de roles de la sesión.
  const [emailVerified, setEmailVerified] = useState(false);

  const ref = useRef(null);

  const session = useSession();
  const user = session?.data?.user as Session["user"];

  useEffect(() => {
    const user = session?.data?.user as Session["user"];
    if (user) {
      if (user.role) {
        console.log("Role: ", user.role);
        setEmailVerified(true);
        if (user.role == Role.NEW_USER_WITH_USERNAME) {
          console.log("New user with username");
          enterPlanInfoAndGoToNextStep(4, true);
        } else {
          enterPlanInfoAndGoToNextStep(3, false);
        }
      }
    }
  }, [session]);

  const restart = () => {
    setTimeLeft(2); // Reset the timer
    setRestartTrigger(!restartTrigger); // Restart the observer
  };

  //TODO: Sería mejor que el trigger de la cuenta atrás viniera del botón anterior, y no tener que observar

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    const copyiedRef = ref.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        let timer: NodeJS.Timeout | null = null;
        if (entry.isIntersecting) {
          timer = setInterval(() => {
            setTimeLeft((prevTime) => {
              if (prevTime === 0) {
                clearInterval(timer!);
                return prevTime;
              }
              return prevTime - 1;
            });
          }, 1000);
        } else {
          clearInterval(timer!);
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (timer) {
        clearInterval(timer);
      }
      if (copyiedRef) {
        observer.unobserve(copyiedRef);
      }
    };
  }, [restartTrigger]);

  function handleClick() {
    if (selectedView == assignedStep) {
      console.log(user.role == Role.NEW_USER_WITH_USERNAME);
      if (user.role == Role.NEW_USER_WITH_USERNAME) {
        console.log("New user with username");
        enterPlanInfoAndGoToNextStep(4, true);
      } else {
        enterPlanInfoAndGoToNextStep(3, false);
      }
    }
  }

  async function resendEmail() {
    console.log("Resend email");
    console.log("Email: ", inputEmail);
    restart();

    await signIn("email", {
      email: inputEmail,
      redirect: false,
      callbackUrl: `${window.location.origin}/email_login_success`,
    });
  }

  return (
    <div ref={ref} className="sidebar-view-container">
      <div
        style={{
          padding: "0 15%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "40px",
        }}
      >
        <div>
          <div>
            <h1 style={{ fontSize: "24px" }}>Check your email</h1>
          </div>
        </div>
        <div>
          <p style={{ color: "#A3A3A3" }}>
            Need another email? Please wait {timeLeft} seconds
          </p>
          <SidebarButton
            onClick={() => resendEmail()}
            text="Resend verification email"
            disabled={timeLeft != 0 || emailVerified}
          />
        </div>
      </div>
    </div>
  );
}

export function SidebarUsernameInput({
  enterPlanInfoAndGoToNextStep,
  assignedStep,
  selectedView,
  inputUsername,
  setInputUsername,
}: {
  enterPlanInfoAndGoToNextStep: (
    selectedView: number,
    animatePlanInfo: boolean
  ) => Promise<void>;
  assignedStep: number;
  selectedView: number;
  inputUsername: string;
  setInputUsername: (username: string) => void;
}) {
  const [usernameError, setUsernameError] = useState(false);
  const session = useSession();
  const user = session?.data?.user as Session["user"];

  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (selectedView == assignedStep) {
      setLoading(true);
      if (user.role == Role.NEW_USER_WITH_USERNAME) {
        const response = await axios.post("/api/users/update-beemeral-user", {
          userData: {
            id: user.id,
            username: inputUsername,
            tier: null,
            stripeCustomerId: null,
            storageUsed: null,
          } as BeemeralNullableUser,
          user: user.id,
        });

        if (response.data.userExists) {
          setUsernameError(true);
          console.log("Username already exists");
          setLoading(false);
          return;
        }
      } else {
        const response = await axios.post("/api/users/create-beemeral-user", {
          username: inputUsername,
          user: user.id,
        });
        console.log(response.data);

        if (response.data.userExists) {
          setUsernameError(true);
          console.log("Username already exists");
          setLoading(false);
          return;
        }
      }
      await enterPlanInfoAndGoToNextStep(4, true);
      setLoading(false);
    }
  }

  return (
    <div className="sidebar-view-container">
      <h1 style={{ fontSize: "24px" }}>Create an account</h1>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
          width: "350px",
        }}
      >
        <div>
          <label htmlFor="username">Username</label>
          <input
            value={inputUsername}
            onChange={(e) => {
              setUsernameError(false);
              setInputUsername(e.target.value);
            }}
            type="text"
            id="username"
            maxLength={20}
          ></input>
          <p style={{ minHeight: "20px", marginTop: "5px", color: "#b22424" }}>
            {usernameError ? "That username is already taken!" : ""}
          </p>
        </div>
        <SidebarButton
          onClick={handleClick}
          text="Continue"
          disabled={loading}
        />
      </div>
    </div>
  );
}

export function SidebarPlanSelection({
  goToNextStep,
  selectedPlan,
  setSelectedPlan,
  assignedStep,
  selectedView,
}: {
  goToNextStep: (selectedView: number) => void;
  goToPreviousStep: (selectedView: number) => Promise<void>;
  exitPlanInfo: () => void;
  selectedPlan: number;
  setSelectedPlan: (plan: number) => void;

  assignedStep: number;
  selectedView: number;
}) {
  function handleClick() {
    if (selectedView == assignedStep) {
      goToNextStep(5);
    }
  }

  function handlePlanSelection(plan: number) {
    if (selectedView == assignedStep) {
      setSelectedPlan(plan);
    }
  }

  return (
    <div className="sidebar-view-container">
      <div
        style={{
          display: "grid",
          gridTemplateRows: "20px 400px",
          marginTop: "200px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <div
            className={
              selectedPlan != 1
                ? "sidebar-plan-container"
                : "sidebar-plan-active-container"
            }
            onClick={() => handlePlanSelection(1)}
          >
            <div style={{ display: "flex", gap: "10px" }}>
              <div style={{ width: "18px", height: "18px" }}>
                <span className="custom-radio">
                  {selectedPlan == 1 && (
                    <span className="custom-radio-dot"></span>
                  )}
                </span>
              </div>
              <p>Indie plan</p>
            </div>
            <p> 4.9€ / month per seat</p>
          </div>

          <div
            className={
              selectedPlan != 2
                ? "sidebar-plan-container"
                : "sidebar-plan-active-container"
            }
            onClick={() => {
              handlePlanSelection(2);
            }}
          >
            <div style={{ display: "flex", gap: "10px" }}>
              <div style={{ width: "18px", height: "18px" }}>
                <span className="custom-radio">
                  {selectedPlan == 2 && (
                    <span className="custom-radio-dot"></span>
                  )}
                </span>
              </div>
              <p>Pro plan</p>
            </div>
            <p> 14.9€ / month per seat</p>
          </div>

          <div
            className={
              selectedPlan != 3
                ? "sidebar-plan-container"
                : "sidebar-plan-active-container"
            }
            onClick={() => handlePlanSelection(3)}
          >
            <div style={{ display: "flex", gap: "10px" }}>
              <div style={{ width: "18px", height: "18px" }}>
                <span className="custom-radio">
                  {selectedPlan == 3 && (
                    <span className="custom-radio-dot"></span>
                  )}
                </span>
              </div>
              <p>Advanced plan</p>
            </div>
            <p> 29.9€ / month per seat</p>
          </div>
        </div>
        <div style={{ alignSelf: "end" }}>
          <SidebarButton onClick={handleClick} text="Continue" />
        </div>
      </div>
    </div>
  );
}

export function SidebarStripeAddressForm({
  goToNextStep: goToNextStep,
  assignedStep,
  selectedView,
  isCompany,
  setIsCompany,
  companyName,
  setCompanyName,
  vatNumber,
  setVatNumber,
  vatNumberError,
  setVatNumberError,
}: {
  goToNextStep: (selectedView: number) => void;
  goToPreviousStep: (selectedView: number) => Promise<void>;
  assignedStep: number;
  selectedView: number;

  isCompany: boolean;
  setIsCompany: (isCompany: boolean) => void;
  companyName: string;
  setCompanyName: (companyName: string) => void;
  vatNumber: string;
  setVatNumber: (vatNumber: string) => void;
  vatNumberError: number;
  setVatNumberError: (vatNumberError: number) => void;
}) {
  const [stripeReady, setStripeReady] = useState(false);
  const [companyNameError, setCompanyNameError] = useState(false);
  const elements = useElements();

  async function handleClick() {
    if (selectedView == assignedStep) {
      if (isCompany && companyName == "") {
        setCompanyNameError(true);
        if (vatNumber == "") {
          setVatNumberError(1);
        }
        return;
      }
      const { error: submitError } = await (elements && elements.submit
        ? elements.submit()
        : {});

      if (!submitError) {
        goToNextStep(6);
      }
    }
  }

  return (
    <div className="sidebar-stripe-view-container">
      <div>
        <AddressElement
          options={{ mode: "billing" }}
          onReady={() => setStripeReady(true)}
        />
      </div>
      {isCompany ? (
        <div id="Company Input">
          <div
            style={{
              display: "grid",
              gap: "20px",
              gridTemplateColumns: "1fr 0.8fr",
              marginTop: "20px",
            }}
          >
            <div style={{ display: "grid" }}>
              <label className="form-text" htmlFor="company-name-input">
                Company Name
              </label>
              <input
                id="company-name-input"
                type="text"
                style={{ marginTop: "2px" }}
                className={companyNameError ? "form-input-error" : ""}
                placeholder="Company"
                value={companyName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setCompanyName(e.target.value);
                  setCompanyNameError(false);
                }}
              ></input>
            </div>
            <div style={{ display: "grid" }}>
              <label className="form-text" htmlFor="VAT-input">
                VAT Number
              </label>
              <input
                id="VAT-input"
                type="text"
                style={{ marginTop: "2px" }}
                className={vatNumberError > 0 ? "form-input-error" : ""}
                value={vatNumber}
                placeholder="VAT"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setVatNumber(e.target.value);
                  setVatNumberError(0);
                }}
              ></input>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gap: "20px",
              gridTemplateColumns: "1fr 0.85fr",
              alignContent: "center",
              justifyContent: "start",
              marginTop: "4px",
              width: "375px",
            }}
          >
            <div>
              {companyNameError ? (
                <label className="form-text-error">
                  This field is incomplete.
                </label>
              ) : null}
            </div>
            <div>
              {vatNumberError == 1 ? (
                <label className="form-text-error">
                  This field is incomplete.
                </label>
              ) : null}
              {vatNumberError == 2 ? (
                <label className="form-text-error">Invalid VAT Number.</label>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
      {stripeReady ? (
        <div>
          <div style={{ marginTop: "15px", marginBottom: "15px" }}>
            <input
              type="checkbox"
              id="company-checkbox" // Add an id to the checkbox input
              checked={isCompany}
              onChange={(e) => setIsCompany(e.target.checked)}
            />
            <label htmlFor="company-checkbox" style={{ lineHeight: "15px" }}>
              {" "}
              I am a company
            </label>
          </div>
          <SidebarButton onClick={handleClick} text="Continue" />
        </div>
      ) : null}
    </div>
  );
}

export function SidebarStripePayForm({
  assignedStep,
  selectedView,
  errorMessage = "",
  promotionCode,
  setPromotionCode,
  promotionCodeError,
  setPromotionCodeError,
  stripeSubmitLoading,
}: {
  assignedStep: number;
  selectedView: number;

  errorMessage: string;
  promotionCode: string;
  setPromotionCode: (promotionCode: string) => void;
  promotionCodeError: boolean;
  setPromotionCodeError: (promotionCodeError: boolean) => void;
  stripeSubmitLoading: boolean;
}) {
  const [hasPromotionCode, setHasPromotionCode] = useState(false);

  function handleClick() {
    if (selectedView == assignedStep) {
      // goToNextStep(7);
    }
  }

  return (
    <div className="sidebar-stripe-view-container">
      <div>
        <PaymentElement id="payement-element" />
        <p className="form-text-error" style={{ marginTop: "15px" }}>
          {errorMessage}
        </p>
      </div>

      {hasPromotionCode ? (
        <div>
          <div style={{ display: "grid" }}>
            <label className="form-text" htmlFor="promotion-code-input">
              Promotion Code
            </label>
            <input
              id="promotion-code-input"
              type="text"
              className={
                promotionCodeError ? "custom-input-error" : "custom-input"
              }
              value={promotionCode}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setPromotionCode(e.target.value);
                setPromotionCodeError(false);
              }}
            ></input>
            {promotionCodeError ? (
              <div>
                <label className="form-text-error">
                  Invalid promotion code.
                </label>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <div style={{ marginTop: "15px", marginBottom: "15px" }}>
        <input
          type="checkbox"
          id="promotion-code-checkbox" // Add an id to the checkbox input
          checked={hasPromotionCode}
          style={
            hasPromotionCode
              ? { margin: "20px 0px", marginTop: "20px" }
              : { margin: "20px 0px", marginTop: "0px" }
          }
          onChange={(e) => setHasPromotionCode(e.target.checked)}
        />

        <label
          className="form-text"
          style={{ lineHeight: "15px" }}
          htmlFor="promotion-code-checkbox"
        >
          {" "}
          I have a promotion code
        </label>
      </div>
      <div>
        {/*TODO: Que sólo se haga submit una vez. */}
        <SidebarButton
          onClick={handleClick}
          text="Continue"
          type="submit"
          disabled={stripeSubmitLoading}
        />
      </div>
    </div>
  );
}

export function SidebarConfirmationInfo() {
  return (
    <div className="sidebar-view-container">
      <h1>Confirming your account!</h1>
      <p>{"Please, don't abbandon this page, you will be redirected!"}</p>
    </div>
  );
}

type BeemeralNullableUser = {
  id: string | null;
  username?: string | null;
  tier?: number | null;
  stripeCustomerId?: string | null;
  storageUsed?: bigint | null;
};
