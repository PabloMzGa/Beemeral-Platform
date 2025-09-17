"use client";
import {
  SidebarLoginButtons,
  SidebarEmailInput,
  SidebarEmailVerification,
  SidebarUsernameInput,
  SidebarPlanSelection,
  SidebarStripeAddressForm,
  SidebarStripePayForm,
  SidebarConfirmationInfo,
} from "./Sidebar_Views";
import { useAnimate } from "framer-motion";
import { use, useEffect, useRef, useState } from "react";
import { useStripe, useElements, Elements } from "@stripe/react-stripe-js";
import axios from "axios";
import { Provider, Role } from "@prisma/client";
import { signOut, useSession } from "next-auth/react";
import { usePathname, useSearchParams } from "next/navigation";

import {
  CustomFontSource,
  StripeElementsOptions,
  loadStripe,
} from "@stripe/stripe-js";
import { useRouter } from "next/navigation";

import { animate } from "framer-motion";

//////////////////////////////////////////////////////////////////////////////////////////

export default function Sidebar({
  serverSession,
  username,
}: {
  serverSession: Session;
  username: string;
}) {
  const [planInfoScope, animatePlanInfo] = useAnimate();
  const [selectedPlan, setSelectedPlan] = useState(2);
  const [isPlanInfoVisible, setIsPlanInfoVisible] = useState(false);

  const pathname = usePathname();

  async function enterPlanInfo() {
    if (!isPlanInfoVisible) {
      setIsPlanInfoVisible(true);
      await animatePlanInfo(
        planInfoScope.current,
        { x: 100 + "%" },
        { duration: 0 }
      );

      await animatePlanInfo(
        planInfoScope.current,
        { x: 0 + "%" },
        { ease: "circIn", duration: 0.7 }
      );
    }
  }

  async function exitPlanInfo() {
    if (isPlanInfoVisible) {
      console.log("Exiting Plan Info");
      setIsPlanInfoVisible(false);

      await animatePlanInfo(
        planInfoScope.current,
        { x: 100 + "%" },
        { ease: "circIn", duration: 0.7 }
      );
    }
  }

  // STRIPE CONFIG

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
      fontSizeBase: "16px",
      colorText: "white",
      colorTextSecondary: "#6B7280",
      colorBackground: "#212322 ",
      colorDanger: "#b22424",
      borderRadius: "4px",
      gridRowSpacing: "20px",
    },
    rules: {
      ".Label": {
        color: "#a3a3a3",
      },
      ".Input": {
        backgroundColor: "#212322",
        border: "1px solid #a3a3a3",
        borderRadius: "4px",
        width: "100%",
        height: "50px",
        color: "white",
        fontSize: "23px",
        padding: "11.5px 5px",
        paddingBlock: "1px",
        paddingInline: "2px",
      },
    },
  };

  const rubikfont: CustomFontSource = {
    family: "Rubik",
    src: `url("/fonts/Rubik-VariableFont_wght.ttf") format("truetype");`,
    weight: "400",
  };

  const options: StripeElementsOptions = {
    mode: "subscription",
    amount:
      selectedPlan === 1
        ? 490
        : selectedPlan === 2
        ? 1490
        : selectedPlan == 3
        ? 2990
        : undefined,
    currency: "eur",
    fonts: [rubikfont],
    appearance,
  };

  return (
    <div>
      {pathname != "/email_login_success" && pathname != "/google_sigin" ? (
        <div
          style={{
            color: "#fff",
            height: "100%",
            backgroundColor: "#212322",
          }}
        >
          <div className="sidebar">
            <div
              ref={planInfoScope}
              className="sidebar-plan-info-container-position "
            >
              <PlanInfo plan={selectedPlan} />
            </div>
            <Elements options={options} stripe={stripePromise}>
              <SidebarForm
                enterPlanInfo={enterPlanInfo}
                exitPlanInfo={exitPlanInfo}
                selectedPlan={selectedPlan}
                setSelectedPlan={setSelectedPlan}
                serverSession={serverSession}
                username={username}
              />
            </Elements>
          </div>
        </div>
      ) : (
        <></>
      )}
    </div>
  );
}

//////////////////////////////////////////////////////////////////////////////////////////

function SidebarForm({
  enterPlanInfo,
  exitPlanInfo,
  selectedPlan,
  setSelectedPlan,
  serverSession,
  username,
}: {
  enterPlanInfo: () => void;
  exitPlanInfo: () => void;
  selectedPlan: number;
  setSelectedPlan: (plan: number) => void;
  serverSession: Session;
  username: string;
}) {
  const [inputEmail, setInputEmail] = useState(serverSession?.user.email || "");
  const [inputUsername, setInputUsername] = useState(username);

  const [selectedView, setSelectedView] = useState(
    serverSession?.user?.role === Role.NEW_USER
      ? 3
      : serverSession?.user?.role === Role.NEW_USER_WITH_USERNAME
      ? 4
      : 0
  );

  const [viewsToRender, setViewsToRender] = useState([
    serverSession?.user?.role === Role.NEW_USER
      ? 3
      : serverSession?.user?.role === Role.NEW_USER_WITH_USERNAME
      ? 4
      : 0,
  ]);

  const [formYPosition, setFormYPosition] = useState(0);

  const searchParams = useSearchParams();

  const router = useRouter();

  const [firstLoad, setFirstLoad] = useState(false);
  const session = useSession() as {
    status: string;
    data: Session | null;
  };

  useEffect(() => {
    if (
      serverSession?.user?.role === Role.NEW_USER_WITH_USERNAME &&
      !firstLoad
    ) {
      setFirstLoad(true);
      enterPlanInfo();
    }
  });

  const [confirmingSetup, setConfirmingSetup] = useState(false);
  //Check if user is confirming a setupIntent.
  useEffect(() => {
    async function confirmSetup() {
      if (confirmingSetup) return;
      setConfirmingSetup(true);
      const setupIntent = searchParams.get("setup_intent");
      const setupIntentSecret = searchParams.get("setup_intent_client_secret");
      const subscriptionId = searchParams.get("subscription_id");

      if (setupIntent && setupIntentSecret) {
        goToNextStep(7);
        if (
          session?.data?.user?.role === Role.ACTIVE_USER ||
          session?.data?.user?.role === Role.DUE_USER
        ) {
          //En teoría no debería llegar aquí, pero por si acaso
          console.log(
            "User already has a tier, so it should be already registered on Stripe"
          );
          return;
        }

        console.log("Confirming setup");

        const response = await axios.post(
          "/api/payment/confirm-trial-subscription",
          {
            setupIntentId: setupIntent,
            setupIntentClientSecret: setupIntentSecret,
            subscriptionId: subscriptionId,
          }
        );

        if (response.status == 200) {
           router.push(process.env.NEXT_PUBLIC_LOGGED_IN_URL!);
        }
      }
    }
    confirmSetup();
  });

  //Send the user to the app inmediatly after logging
  useEffect(() => {
    if (session.status != "loading") {
      if (!session || !session.data) return;
      if (
        session?.data?.user?.role === Role.ACTIVE_USER ||
        session?.data?.user?.role === Role.DUE_USER
      ) {
         router.push(process.env.NEXT_PUBLIC_LOGGED_IN_URL!);
      }
    }
  });

  const [logged, setLogged] = useState(false);
  useEffect(() => {
    if (session.status == "authenticated") {
      if (!logged) {
        moveAfterLogin();
        setLogged(true);
      }
    } else {
      setLogged(false);
    }
  }, [session]);

  function moveAfterLogin() {
    if (!session.data) return;
    if (session.status == "loading") return;

    
    if (session.data.user.currentProvider == Provider.GOOGLE) {
      switch (session.data.user.role) {
        case Role.NEW_USER:
          goToNextStep(3);
          break;
        case Role.NEW_USER_WITH_USERNAME:
          goToNextStep(4);
          break;
      }
    }
  }

  async function goToNextStep(nextView: number) {
    if (nextView == selectedView) return;
    setSelectedView(nextView);
    setViewsToRender([...viewsToRender, nextView]);

    await animate(formYPosition, formYPosition - 100, {
      ease: "backInOut",
      duration: 1,
      delay: 0.2,
      onUpdate: (latest) => {
        setFormYPosition(latest);
      },
    });
  }

  //TODO: No es totalmente universal. Con ciertos ordénes de pasos, puede que no funcione.
  // pero en principio mientras no hagamos vueltas atrás en mitad del proceso a vistas que no existen, debería funcionar.
  //La idea de crear nuevas vistas es para los casos en los que la sidebar se inicializa en otros pasos que no sean el 0.

  //TODO?: Quizás sería mejor idea inicializar la lista con todos los componentes y desplazarla en vez de ir creando nuevos.
  //Se decidirá cuando se actualice y se vea si se necesitan crear nuevos o va a ser reliativamente fijo el formulario.
  let goingToPreviousStep = false;
  async function goToPreviousStep(previousView: number) {
    if (goingToPreviousStep) return;
    goingToPreviousStep = true;
    if (previousView == selectedView) return;
    const previousSelectedView = selectedView;
    setSelectedView(previousView);

    let newViewsToRender = [...viewsToRender];

    if (viewsToRender.includes(previousView) == false) {
      console.log("View not found");
      newViewsToRender.splice(newViewsToRender.length - 1, 0, previousView);
      setViewsToRender(newViewsToRender);

      const indexDistance = Math.abs(
        newViewsToRender.indexOf(previousView) -
          newViewsToRender.indexOf(previousSelectedView)
      );
      setFormYPosition(formYPosition - 100);

      //Restamos 100 porque al ser asíncrono el setFormYPosition, si no lo hacemos,
      //se desplaza 100px más de lo que debería al no darle tiempo a actualizar el valor.
      const targetPosition = formYPosition * indexDistance;
      console.log("Target position: " + targetPosition);
      await animate(formYPosition - 100, targetPosition, {
        ease: "backInOut",
        duration: 1,
        delay: 0.2,
        onUpdate: (latest) => {
          setFormYPosition(latest);
        },
      });
    } else {
      console.log("View found");
      const indexDistance = Math.abs(
        newViewsToRender.indexOf(previousView) -
          newViewsToRender.indexOf(previousSelectedView)
      );

      await animate(formYPosition, formYPosition + 100 * indexDistance, {
        ease: "backInOut",
        duration: 1,
        delay: 0.2,
        onUpdate: (latest) => {
          setFormYPosition(latest);
        },
      });
    }

    const previousViewIndex = newViewsToRender.indexOf(previousView);

    if (previousViewIndex > -1) {
      for (let i = newViewsToRender.length - 1; i > previousViewIndex; i--) {
        newViewsToRender.splice(i, 1);
      }

      setViewsToRender([...newViewsToRender]);
    }
    goingToPreviousStep = false;
  }

  async function enterPlanInfoAndGoToNextStep(
    nextView: number,
    animatePlanInfo: boolean
  ) {
    if (animatePlanInfo) {
      enterPlanInfo();
    }
    await goToNextStep(nextView);
  }

  //STRIPE STUFF//
  const elements = useElements();
  const stripe = useStripe();

  const [errorMessage, setErrorMessage] = useState("");
  const [isCompany, setIsCompany] = useState(false);

  const [companyName, setCompanyName] = useState("");
  const [vatNumber, setVatNumber] = useState("");

  const [promotionCode, setPromotionCode] = useState("");
  const [promotionCodeError, setPromotionCodeError] = useState(false);

  const [vatNumberError, setVatNumberError] = useState(0);

  const [stripeSubmitLoading, setStripeSubmitLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    try {
      setStripeSubmitLoading(true);
      console.log("Submit");
      // We don't want to let default form submission happen here,
      // which would refresh the page.
      event.preventDefault();

      setErrorMessage("");
      if (!stripe) {
        // Stripe.js hasn't yet loaded.
        // Make sure to disable form submission until Stripe.js has loaded.+
        //TODO: Handle error
        setStripeSubmitLoading(false);
        return;
      }

      // Trigger form validation and wallet collection
      const { error: submitError } = await (elements && elements.submit
        ? elements.submit()
        : {});
      if (submitError) {
        handleError(submitError);
        return;
      }

      const adrressInfo = await elements?.getElement("address")?.getValue();

      const clientResponse = await axios.post("/api/payment/create-client", {
        address: adrressInfo?.value,
        companyName: companyName,
        vatNumber: isCompany ? vatNumber : "",
      });

      const res = await axios.post("/api/payment/create-subscription", {
        plan: selectedPlan,
        promotionCode: promotionCode,
      });

      const { type, clientSecret, subscriptionId } = await res.data;
      const confirmIntent =
        type === "setup" ? stripe.confirmSetup : stripe.confirmPayment;

      if (elements == null) {
        throw new Error("Elements is null");
      }
      console.log("Customer ID: " + clientResponse.data.customerId);

      // Confirm the Intent using the details collected by the Payment Element
      const { error } = await confirmIntent({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}?subscription_id=${subscriptionId}`,
        },
      });

      if (error) {
        // This point is only reached if there's an immediate error when confirming the Intent.
        // Show the error to your customer (for example, "payment details incomplete").
        handleError(error, clientResponse.data.customerId);
      } else {
        // Your customer is redirected to your `return_url`. For some payment
        // methods like iDEAL, your customer is redirected to an intermediate
        // site first to authorize the payment, then redirected to the `return_url`.
      }
      setStripeSubmitLoading(false);
    } catch (e: any) {
      console.log("Catch Error");
      console.log(e);

      if (e.response.data.vatError == true) {
        setVatNumberError(2);
        const failedClientId = e.response.data.customerId;
        await axios.delete("/api/payment/cancel-client", {
          data: {
            customerId: failedClientId,
          },
        });
        console.log("Canceled client: " + failedClientId);
        //TODO -->VOLVER ATRÁS
      } else if (e.response.data.promotionError == true) {
        setPromotionCodeError(true);
        const failedClientId = e.response.data.customerId;
        await axios.delete("/api/payment/cancel-client", {
          data: {
            customerId: failedClientId,
          },
        });
        console.log("Canceled client: " + failedClientId);
      } else {
        if (e.response.data.customerId) {
          const failedClientId = e.response.data.customerId;
          await axios.delete("/api/payment/cancel-client", {
            data: {
              customerId: failedClientId,
            },
          });
          console.log("Canceled client: " + failedClientId);
        }
      }
      setStripeSubmitLoading(false);
    }
  };

  const handleError = async (error: any, failedClientId = "") => {
    console.log("Error");
    console.log(error);
    if (error.type === "card_error") {
      setErrorMessage(error.message);
    }

    //TODO: No me gusta crear un cliente y borrarlo cada vez que falle. Creo que habría que comprobar la validez
    // del método de pago y sólo crear el cliente cuando se ha confirmado, pero no sé cómo hacerlo con Stripe.
    if (failedClientId !== "") {
      await axios.delete("/api/payment/cancel-client", {
        data: {
          customerId: failedClientId,
        },
      });
      console.log("Canceled client: " + failedClientId);
    }
    setStripeSubmitLoading(false);
  };

  const views = {
    0: (
      <SidebarLoginButtons
        goToNextStep={goToNextStep}
        assignedStep={0}
        selectedView={selectedView}
      />
    ),
    1: (
      <SidebarEmailInput
        goToNextStep={goToNextStep}
        assignedStep={1}
        selectedView={selectedView}
        inputEmail={inputEmail}
        setInputEmail={setInputEmail}
      />
    ),
    2: (
      <SidebarEmailVerification
        enterPlanInfoAndGoToNextStep={enterPlanInfoAndGoToNextStep}
        goToPreviousStep={goToPreviousStep}
        assignedStep={2}
        selectedView={selectedView}
        inputEmail={inputEmail}
      />
    ),
    3: (
      <SidebarUsernameInput
        enterPlanInfoAndGoToNextStep={enterPlanInfoAndGoToNextStep}
        assignedStep={3}
        selectedView={selectedView}
        inputUsername={inputUsername}
        setInputUsername={setInputUsername}
      />
    ),
    4: (
      <SidebarPlanSelection
        goToNextStep={goToNextStep}
        goToPreviousStep={goToPreviousStep}
        exitPlanInfo={exitPlanInfo}
        selectedPlan={selectedPlan}
        setSelectedPlan={setSelectedPlan}
        assignedStep={4}
        selectedView={selectedView}
      />
    ),
    5: (
      <SidebarStripeAddressForm
        goToNextStep={goToNextStep}
        goToPreviousStep={goToPreviousStep}
        assignedStep={5}
        selectedView={selectedView}
        isCompany={isCompany}
        setIsCompany={setIsCompany}
        companyName={companyName}
        setCompanyName={setCompanyName}
        vatNumber={vatNumber}
        setVatNumber={setVatNumber}
        vatNumberError={vatNumberError}
        setVatNumberError={setVatNumberError}
      />
    ),
    6: (
      <SidebarStripePayForm
        assignedStep={6}
        selectedView={selectedView}
        errorMessage={errorMessage}
        promotionCode={promotionCode}
        setPromotionCode={setPromotionCode}
        promotionCodeError={promotionCodeError}
        setPromotionCodeError={setPromotionCodeError}
        stripeSubmitLoading={stripeSubmitLoading}
      />
    ),
    7: <SidebarConfirmationInfo />,
  };

  return (
    <form onSubmit={handleSubmit}>
      <div
        id="register-form"
        className="sidebar-views-container"
        style={{ transform: `translateY(${formYPosition}vh)` }}
      >
        {viewsToRender.map((key) => {
          const value = views[Number(key) as keyof typeof views];
          return (
            <div
              id={"View " + Number(key)}
              style={{ display: "grid" }}
              key={key}
            >
              {value}
            </div>
          );
        })}
      </div>
      {/* 
      <div
        id="selected-view"
        style={{
          color: "#FFF",
          zIndex: "999",
          position: "absolute",
          bottom: "100px",
        }}
      >
        Selected view: {selectedView}
      </div>
      <div
        id="selected-view"
        style={{
          color: "#FFF",
          zIndex: "999",
          position: "absolute",
          bottom: "120px",
        }}
      >
        Views To Render {viewsToRender.map((key) => key + ", ") || "None"}
      </div>{" "}
      <div
        id="selected-view"
        style={{
          color: "#FFF",
          zIndex: "999",
          position: "absolute",
          bottom: "140px",
        }}
      >
        Y Position {formYPosition}
      </div>
      */}
      <BackButton
        selectedView={selectedView}
        goToPreviousStep={goToPreviousStep}
        exitPlanInfo={exitPlanInfo}
      />
    </form>
  );
}

//////////////////////////////////////////////////////////////////////////////////////////

function PlanInfo({ plan }: { plan: number }) {
  function getFutureDate() {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    return `${date.getDate()}, ${monthNames[date.getMonth()]}`;
  }

  return (
    <div className="sidebar-plan-info-container">
      <div>
        <h2>
          {plan == 1
            ? "Indie Plan"
            : plan == 2
            ? "Pro Plan"
            : plan == 3
            ? "Advanced Plan"
            : "Error selecting plan"}
        </h2>
        <h3>0€ until {getFutureDate()}</h3>
      </div>
      <div>
        <h2>then</h2>
        <h3>
          {plan == 1
            ? "4.9 per month"
            : plan == 2
            ? "14.9 per month"
            : plan == 3
            ? "29.9 per month"
            : "Error selecting plan"}
        </h3>
      </div>
    </div>
  );
}

//////////////////////////////////////////////////////////////////////////////////////////

function BackButton({
  selectedView,
  goToPreviousStep,
  exitPlanInfo,
}: {
  selectedView: number;
  goToPreviousStep: (previousView: number) => Promise<void>;
  exitPlanInfo: () => void;
}) {
  const [disabled, setDisabled] = useState(true);
  const session = useSession() as {
    status: string;
    data: Session | null;
  };

  //Esto es un parche enorme, pero es la única forma de mantener el botón visible mientras carga todo y no
  //explota si se pincha mientras se realizan las animaciones.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDisabled(false);
    }, 1000); // Change 5000 (5 seconds) to the desired time in milliseconds

    return () => {
      clearTimeout(timer);
    };
  }, []);

  //Esto nos permite saber el valor anterior.
  const prevSelectedViewRef = useRef(selectedView);

  useEffect(() => {
    if (selectedView == 7) {
      console.log("Step 7");
      setDisabled(true);

      setButtonColor("#ffffff00");
    }
  }, [selectedView]);

  async function handleClick() {
    if (session.status == "loading") {
      console.log(
        "La sesion no está definida. No se puede hacer click en el botón de atrás."
      );
      return;
    }
    console.log(session);
    setDisabled(true);

    if (selectedView == 1) {
      setDisabled(true);
      animate(buttonColor, "#ffffff00", {
        duration: 0.1,
        onUpdate: (latest) => {
          setButtonColor(latest);
        },
      });
    }

    switch (selectedView) {
      case 1:
        await goToPreviousStep(0);
        break;

      case 2:
        await goToPreviousStep(1);
        signOut({ redirect: false });
        setDisabled(false);
        break;

      case 3:
        console.log("Click");
        //No queremos que se vuelva al paso 2, porque sólo sirve para confirmar el email.
        if (session.data?.user?.currentProvider == Provider.GOOGLE) {
          await goToPreviousStep(0);
          await animate(buttonColor, "#ffffff00", {
            duration: 0.1,
            onUpdate: (latest) => {
              setButtonColor(latest);
            },
          });
          console;
        } else {
          await goToPreviousStep(1);
        }
        setDisabled(false);
        signOut({ redirect: false });
        break;

      case 4:
        console.log("Saliendo de step 4");
        exitPlanInfo();
        await goToPreviousStep(3);

        setDisabled(false);
        break;

      case 5:
        await goToPreviousStep(4);
        setDisabled(false);
        break;

      case 6:
        await goToPreviousStep(5);

        setDisabled(false);
        break;
    }
  }

  const [buttonColor, setButtonColor] = useState(
    selectedView == 0 || selectedView == 7 ? "#ffffff00" : "#ffffff"
  );

  useEffect(() => {
    if (prevSelectedViewRef.current === 0 && selectedView != 0 && selectedView != 7) {
      animate(buttonColor, "#ffffff", {
        duration: 0.1,
        delay: 1,
        onUpdate: (latest) => {
          setButtonColor(latest);
        },
      });
      setDisabled(false);
    }
    prevSelectedViewRef.current = selectedView;
  }, [selectedView]);

  return (
    <button
      className="sidebar-back-button"
      onClick={handleClick}
      type="button"
      disabled={disabled}
      id="back-button"
      style={{ cursor: disabled ? "default" : "pointer" }}
    >
      <svg
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        x="-50px"
        y="0px"
        viewBox="0 0 26.9 47.1"
        xmlSpace="preserve"
        height={50}
      >
        <path
          fill={buttonColor}
          d="M25.8,35.9l-10,10c-1.3,1.3-3.4,1.3-4.7,0l-10-10c-1.3-1.3-1.2-3.4,0.1-4.7c1.3-1.2,3.3-1.2,4.6,0l4.3,4.3v-32
      	c0-1.8,1.5-3.3,3.3-3.3s3.3,1.5,3.3,3.3v32l4.3-4.3c1.3-1.3,3.4-1.2,4.7,0.1C27,32.6,27,34.6,25.8,35.9z"
        />
      </svg>
    </button>
  );
}

// Type for stripe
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

type Session = {
  user: {
    id?: string;
    name?: string;
    email?: string;
    emailVerified?: Date;
    image?: string;
    role: Role;
    currentProvider: Provider;
  };
  expires: string;
};
