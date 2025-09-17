"use client";

import { get } from "http";
import { useEffect, useState } from "react";
import React from "react";

export function Beechito({
  sizeMultiplier,
  color,
  eyeColor,
  blink,
}: {
  sizeMultiplier: number;
  color: string;
  eyeColor: string;
  blink: boolean;
}) {
  const [counter, setCounter] = useState(0);
  useEffect(() => {
    if (blink) {
      const interval = setInterval(() => {
        setCounter((prevCounter) => prevCounter + 1); // This will trigger the below useEffect
      }, getRandomArbitrary(15000, 25000)); // Change these to the range of milliseconds you want

      // Clear interval on component unmount
      return () => {
        clearInterval(interval);
      };
    }
  }, []);

  useEffect(() => {
    if (blink) {
      const ellipseL = document.getElementById("BeechitoEyeL");
      const ellipseR = document.getElementById("BeechitoEyeR");
      if (ellipseL) {
        animateEllipseRy(ellipseL, 39.04, 0.1, 50);
        animateEllipseRy(ellipseL, 0.1, 39.04, 80);
      }
      if (ellipseR) {
        animateEllipseRy(ellipseR, 39.04, 0.1, 50);
        animateEllipseRy(ellipseR, 0.1, 39.04, 80);
      }
    }
  }, [counter]);

  function getRandomArbitrary(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  function animateEllipseRy(
    ellipse: HTMLElement,
    initialValue: number,
    finalValue: number,
    duration: number
  ): void {
    let start: number | undefined;

    function step(timestamp: number): void {
      if (start === undefined) start = timestamp;
      const elapsed = timestamp - start;

      // Calculate the new ry value
      let currentRy =
        initialValue + ((finalValue - initialValue) * elapsed) / duration;

      currentRy = Math.max(0, currentRy);

      // Set the new ry value
      ellipse.setAttribute("ry", currentRy.toString());

      // If the animation hasn't finished, keep going
      if (elapsed < duration) {
        requestAnimationFrame(step);
      } else {
        // Ensure the final value is set at the end of the animation
        ellipse.setAttribute("ry", finalValue.toString());
      }
    }

    // Start the animation
    requestAnimationFrame(step);
  }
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
        <path fill={color} d="m310.58,0h-157.16C68.69,0,0,68.69,0,153.42v160.58c0,63.27,39.17,117.39,94.59,139.43,5.27,2.1,11.16-1.11,12.34-6.66,7.82-38.77,42.36-68.7,80.96-80.43,1.87-.57,1.44-3.34-.51-3.34h-55.66c-17.51,0-31.71-14.2-31.71-31.71-.1-24.27.07-206.56,0-225.58,0-17.51,14.2-31.71,31.71-31.71h29.87c10.73,0,19.42,8.7,19.42,19.42v34.87c0,6.47,5.24,11.71,11.71,11.71,11.19,0,70.75,0,80.58,0,59.49,0,107.71,48.22,107.71,107.71,4.55,61.54-43.43,115.59-105.71,115.29h0c-1.97,0-2.38,2.78-.49,3.35,17.18,5.19,32.98,13.46,46.15,24.4,17.89,14.86,29.87,33.71,34.68,54.02,1.62,6.83,8.96,10.65,15.45,7.98,54.53-22.46,92.93-76.12,92.93-138.75v-160.58c-.02-84.73-68.71-153.42-153.44-153.42Z" />
        <ellipse fill={eyeColor} id="BeechitoEyeL" cx="217.21" cy="227.04" rx="26.5" ry="39.04" />
        <ellipse fill={eyeColor} id="BeechitoEyeR" cx="310.58" cy="227.04" rx="26.5" ry="39.04" />
      </g>
    </svg>
  );
}
