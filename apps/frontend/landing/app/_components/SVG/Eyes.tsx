import React from "react";

export default function Eyes({
  sizeMultiplier,
  eyeColor,
}: {
  sizeMultiplier: number;
  eyeColor: string;
}) {
  return (
    <svg
      id="Layer_2"
      data-name="Layer 2"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 464 454.08"
      width={30 * sizeMultiplier}
      height={30 * sizeMultiplier}
    >
      <g id="Layer_1-2" data-name="Layer 1-2">
        <ellipse fill={eyeColor} id="BeechitoEyeL" cx="217.21" cy="227.04" rx="26.5" ry="39.04" />
        <ellipse fill={eyeColor} id="BeechitoEyeR" cx="310.58" cy="227.04" rx="26.5" ry="39.04" />
      </g>
    </svg>
  );
}
