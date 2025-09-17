"use client";

//TODO: Hacerlos todo un único componente
import { CircleCheckSVG } from "../SVG/Icons";

export function IndiePlan({ handleClick }: { handleClick: void }) {
  return (
    <div className="plan">
      <div className="pricing-container" style={{ color: "#000" }}>
        <h2 style={{ marginBottom: "26px", color: "#000" }}>Indie Plan</h2>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "8px" }}>
          <h1 style={{ lineHeight: "50px" }}>4,9€</h1>
          <p style={{ color: "#000" }}>
            per user <br /> per month
          </p>
        </div>
        <button onClick={() => handleClick}>Try it for 14 days free</button>
      </div>

      <div
        style={{ width: "100%", height: "2px", backgroundColor: "black" }}
      ></div>

      <div className="features-container">
        <h2>Features</h2>
        <p>A plan for small teams</p>
        <ul>
          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            Free Blender Plugin
          </li>

          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            1 project
          </li>

          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            1 collection
          </li>

          <li style={{ marginTop: "40px" }}>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            25Mb Max file size
          </li>

          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            5Gb Storage
          </li>
        </ul>
      </div>
    </div>
  );
}

export function ProPlan({ handleClick }: { handleClick: void }) {
  return (
    <div className="plan-featured" style={{ padding: "25px 0", border: "0px" }}>
      <div className="pricing-container">
        <h2 style={{ marginBottom: "26px" }}>Pro Plan</h2>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "8px" }}>
          <h1 style={{ lineHeight: "50px" }}>14,9€</h1>
          <p>
            per user <br /> per month
          </p>
        </div>
        <button onClick={() => handleClick}>Try it for 14 days free</button>
      </div>
      <div
        style={{ width: "100%", height: "2px", backgroundColor: "white" }}
      ></div>
      <div className="features-featured-container">
        <h2>Features</h2>
        <p>A plan for consolidated companies</p>
        <ul>
          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            Free Blender Plugin
          </li>

          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            Unlimited headquarters
          </li>

          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            Unlimited projects
          </li>

          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            Unlimited collections
          </li>

          <li style={{ marginTop: "40px" }}>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            250Mb Max file size
          </li>

          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            15Gb Storage
          </li>
        </ul>
      </div>
    </div>
  );
}

export function AdvancedPlan({ handleClick }: { handleClick: void }) {
  return (
    <div className="plan">
      <div className="pricing-container">
        <h2 style={{ marginBottom: "26px" }}>Advanced Plan</h2>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "8px" }}>
          <h1 style={{ lineHeight: "50px" }}>29,9€</h1>
          <p>
            per user <br /> per month
          </p>
        </div>
        <button onClick={() => handleClick}>Try it for 14 days free</button>
      </div>
      <div
        style={{ width: "100%", height: "2px", backgroundColor: "black" }}
      ></div>
      <div className="features-container">
        <h2>Features</h2>
        <p>A plan for consolidated companies</p>
        <ul>
          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            Free Blender Plugin
          </li>

          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            Unlimited headquarters
          </li>

          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            Unlimited projects
          </li>

          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            Unlimited collections
          </li>

          <li style={{ marginTop: "40px" }}>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            100Mb Max file size
          </li>

          <li>
            <CircleCheckSVG
              sizeMultiplier={1.1}
              color="#1E3050"
              backgroundColor="#00B282"
            />
            30Gb Storage
          </li>
        </ul>
      </div>
    </div>
  );
}
