import {
  IndiePlan,
  ProPlan,
  AdvancedPlan,
} from "@/app/_components/cards/PlanCards";

export default function PricingTable() {
  function handlePlanClick() {
  }

  return (
    <div id="Pricing"
      style={{
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div className="logo-container"></div>
      <div>
        <h1 style={{ color: "#000" }}>Choose your path...</h1>
        <div className="plan-container">
          <IndiePlan handleClick={handlePlanClick()} />

          <div className="plan-featured-container">
            <ProPlan handleClick={handlePlanClick()}></ProPlan>
          </div>
          <AdvancedPlan handleClick={handlePlanClick()} />
        </div>
      </div>
    </div>
  );
}
