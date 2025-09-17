import React from "react";

export function FlagSVG({
  sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={sizeMultiplier * 14}
      height={sizeMultiplier * 16}
      viewBox="0 0 14 16"
      fill="none"
    >
      <g clipPath="url(#clip0_1233_8906)">
        <path
          d="M14 1.5V12C12.0281 12.7031 11.4281 13 10.2656 13C8.30313 13 7.55937 12 5.6 12C4.95625 12 4.45625 12.1125 4 12.2563V10.2563C4.45625 10.1125 4.95625 10 5.6 10C7.55937 10 8.30313 11 10.2656 11C10.9031 11 11.3781 10.9063 12 10.7094V4.20937C11.3781 4.40625 10.9031 4.5 10.2656 4.5C8.30313 4.5 7.55937 3.5 5.6 3.5C4.0125 3.5 3.25937 4.14375 2 4.39687V14C2 14.5531 1.55313 15 1 15C0.446875 15 0 14.5531 0 14V2C0 1.44687 0.446875 1 1 1C1.55313 1 2 1.44687 2 2V2.39687C3.25937 2.14687 4.0125 1.5 5.6 1.5C7.55937 1.5 8.30313 2.5 10.2656 2.5C11.425 2.5 12.0281 2.20312 14 1.5Z"
          fill={color}
        />
      </g>
      <defs>
        <clipPath id="clip0_1233_8906">
          <rect width="14" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function GreenCrossSVG({
  sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={sizeMultiplier * 13}
      height={sizeMultiplier * 13}
      viewBox="0 0 13 13"
      fill="none"
    >
      <path
        d="M7.5 1C7.5 0.446875 7.05313 0 6.5 0C5.94687 0 5.5 0.446875 5.5 1V5.5H1C0.446875 5.5 0 5.94687 0 6.5C0 7.05313 0.446875 7.5 1 7.5H5.5V12C5.5 12.5531 5.94687 13 6.5 13C7.05313 13 7.5 12.5531 7.5 12V7.5H12C12.5531 7.5 13 7.05313 13 6.5C13 5.94687 12.5531 5.5 12 5.5H7.5V1Z"
        fill={color}
      />
    </svg>
  );
}

export function FolderSVG({
  sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={sizeMultiplier * 16}
      height={sizeMultiplier * 16}
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M0 3C0 1.89688 0.896875 1 2 1H6.12813C6.725 1 7.29688 1.2375 7.71875 1.65937L9.05937 3H14C15.1031 3 16 3.89688 16 5V13C16 14.1031 15.1031 15 14 15H2C0.896875 15 0 14.1031 0 13V3ZM2 2.5C1.725 2.5 1.5 2.725 1.5 3V13C1.5 13.275 1.725 13.5 2 13.5H14C14.275 13.5 14.5 13.275 14.5 13V5C14.5 4.725 14.275 4.5 14 4.5H8.95625C8.625 4.5 8.30625 4.36875 8.07187 4.13438L6.65938 2.71875C6.51875 2.57812 6.32813 2.5 6.12813 2.5H2Z"
        fill={color}
      />
    </svg>
  );
}

export function LayersSVG({
  sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={sizeMultiplier * 16}
      height={sizeMultiplier * 16}
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M7.26562 0.161719C7.73125 -0.0539062 8.26875 -0.0539062 8.73438 0.161719L15.5656 3.31797C15.8312 3.43984 16 3.70547 16 3.99922C16 4.29297 15.8312 4.55859 15.5656 4.68047L8.73438 7.83672C8.26875 8.05234 7.73125 8.05234 7.26562 7.83672L0.434375 4.68047C0.16875 4.55547 0 4.28984 0 3.99922C0 3.70859 0.16875 3.43984 0.434375 3.31797L7.26562 0.161719ZM13.9031 6.54922L15.5656 7.31797C15.8312 7.43984 16 7.70547 16 7.99922C16 8.29297 15.8312 8.55859 15.5656 8.68047L8.73438 11.8367C8.26875 12.0523 7.73125 12.0523 7.26562 11.8367L0.434375 8.68047C0.16875 8.55547 0 8.28984 0 7.99922C0 7.70859 0.16875 7.43984 0.434375 7.31797L2.09687 6.54922L6.84688 8.74297C7.57813 9.08047 8.42187 9.08047 9.15312 8.74297L13.9031 6.54922ZM9.15312 12.743L13.9031 10.5492L15.5656 11.318C15.8312 11.4398 16 11.7055 16 11.9992C16 12.293 15.8312 12.5586 15.5656 12.6805L8.73438 15.8367C8.26875 16.0523 7.73125 16.0523 7.26562 15.8367L0.434375 12.6805C0.16875 12.5555 0 12.2898 0 11.9992C0 11.7086 0.16875 11.4398 0.434375 11.318L2.09687 10.5492L6.84688 12.743C7.57813 13.0805 8.42187 13.0805 9.15312 12.743Z"
        fill={color}
      />
    </svg>
  );
}

export function FileSVG({
  sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={sizeMultiplier * 12}
      height={sizeMultiplier * 16}
      viewBox="0 0 12 16"
      fill="none"
    >
      <g clipPath="url(#clip0_1233_8910)">
        <path
          d="M10 14.5C10.275 14.5 10.5 14.275 10.5 14V5H8C7.44687 5 7 4.55313 7 4V1.5H2C1.725 1.5 1.5 1.725 1.5 2V14C1.5 14.275 1.725 14.5 2 14.5H10ZM0 2C0 0.896875 0.896875 0 2 0H7.17188C7.70312 0 8.2125 0.209375 8.5875 0.584375L11.4156 3.4125C11.7906 3.7875 12 4.29688 12 4.82812V14C12 15.1031 11.1031 16 10 16H2C0.896875 16 0 15.1031 0 14V2Z"
          fill={color}
        />
      </g>
      <defs>
        <clipPath id="clip0_1233_8910">
          <rect width="12" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function UpArrowSVG({
  sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={sizeMultiplier * 6}
      height={sizeMultiplier * 6}
      viewBox="0 0 6 6"
      fill="none"
    >
      <path
        d="M2.73506 1.23486C2.88154 1.08838 3.11943 1.08838 3.26592 1.23486L5.51592 3.48486C5.6624 3.63135 5.6624 3.86924 5.51592 4.01572C5.36943 4.16221 5.13154 4.16221 4.98506 4.01572L2.9999 2.03057L1.01475 4.01455C0.868262 4.16104 0.630371 4.16104 0.483887 4.01455C0.337402 3.86807 0.337402 3.63018 0.483887 3.48369L2.73389 1.23369L2.73506 1.23486Z"
        fill={color}
      />
    </svg>
  );
}

export function CircleCheckSVG({
  sizeMultiplier,
  color,
  backgroundColor,
}: {
  sizeMultiplier: number;
  color: string;
  backgroundColor: string;
}) {
  return (
    <svg
      width={sizeMultiplier * 16}
      height={sizeMultiplier * 16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="8" cy="8" r="8" fill={backgroundColor} />
      <g clipPath="url(#clip0_1282_9570)">
        <path
          d="M12.7899 5.26392C13.0689 5.53247 13.0689 5.9686 12.7899 6.23716L7.07561 11.7372C6.7966 12.0057 6.34347 12.0057 6.06445 11.7372L3.20731 8.98716C2.92829 8.7186 2.92829 8.28247 3.20731 8.01392C3.48633 7.74536 3.93945 7.74536 4.21847 8.01392L6.57115 10.2762L11.781 5.26392C12.06 4.99536 12.5131 4.99536 12.7921 5.26392H12.7899Z"
          fill={color}
        />
      </g>
      <defs>
        <clipPath id="clip0_1282_9570">
          <rect
            width={sizeMultiplier * 10}
            height={sizeMultiplier * 11}
            fill="white"
            transform="translate(3 3)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export function X_SVG({
  sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg
      fill={color}
      height={sizeMultiplier * 100}
      width={sizeMultiplier * 100}
      version="1.1"
      id="Capa_1"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      viewBox="0 0 460 460"
      xmlSpace="preserve"
    >
      <path
        d="M285.08,230.397L456.218,59.27c6.076-6.077,6.076-15.911,0-21.986L423.511,4.565c-2.913-2.911-6.866-4.55-10.992-4.55
	c-4.127,0-8.08,1.639-10.993,4.55l-171.138,171.14L59.25,4.565c-2.913-2.911-6.866-4.55-10.993-4.55
	c-4.126,0-8.08,1.639-10.992,4.55L4.558,37.284c-6.077,6.075-6.077,15.909,0,21.986l171.138,171.128L4.575,401.505
	c-6.074,6.077-6.074,15.911,0,21.986l32.709,32.719c2.911,2.911,6.865,4.55,10.992,4.55c4.127,0,8.08-1.639,10.994-4.55
	l171.117-171.12l171.118,171.12c2.913,2.911,6.866,4.55,10.993,4.55c4.128,0,8.081-1.639,10.992-4.55l32.709-32.719
	c6.074-6.075,6.074-15.909,0-21.986L285.08,230.397z"
      />
    </svg>
  );
}

export function QuestionMarkSVG({
  sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      width={800 * sizeMultiplier}
      height={800 * sizeMultiplier}
      viewBox="0 0 52 52"
      enableBackground="new 0 0 52 52"
      xmlSpace="preserve"
    >
      <g>
        <path
          d="M26.7,42.8c0.8,0,1.5,0.7,1.5,1.5v3.2c0,0.8-0.7,1.5-1.5,1.5h-3.2c-0.8,0-1.5-0.7-1.5-1.5v-3.2
		c0-0.8,0.7-1.5,1.5-1.5H26.7z"
        />
        <path
          d="M28.2,35.1c0-2.1,1.3-4,3.1-4.8h0.1c5.2-2.1,8.8-7.2,8.8-13.2c0-7.8-6.4-14.2-14.2-14.2
		c-7.2,0-13.2,5.3-14.2,12.2v0.1c-0.1,0.9,0.6,1.6,1.5,1.6h3.2c0.8,0,1.4-0.5,1.5-1.1v-0.2c0.7-3.7,4-6.5,7.9-6.5
		c4.5,0,8.1,3.6,8.1,8.1c0,2.1-0.8,4-2.1,5.5l-0.1,0.1c-0.9,1-2.1,1.6-3.3,2c-4,1.4-6.7,5.2-6.7,9.4v1.5c0,0.8,0.6,1.4,1.4,1.4h3.2
		c0.8,0,1.6-0.6,1.6-1.5L28.2,35.1z"
        />
      </g>
    </svg>
  );
}

export function UploadSVG({
  sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={21 * sizeMultiplier} height={24 * sizeMultiplier} viewBox="0 0 21 24" fill="none">
      <g clipPath="url(#clip0_1706_6017)">
        <path d="M11.5594 0.439453C10.9734 -0.146484 10.0219 -0.146484 9.43594 0.439453L3.43594 6.43945C2.85 7.02539 2.85 7.97695 3.43594 8.56289C4.02188 9.14883 4.97344 9.14883 5.55937 8.56289L9 5.12227V14.9988C9 15.8285 9.67031 16.4988 10.5 16.4988C11.3297 16.4988 12 15.8285 12 14.9988V5.12227L15.4406 8.56289C16.0266 9.14883 16.9781 9.14883 17.5641 8.56289C18.15 7.97695 18.15 7.02539 17.5641 6.43945L11.5641 0.439453H11.5594ZM3 16.4988C3 15.6691 2.32969 14.9988 1.5 14.9988C0.670312 14.9988 0 15.6691 0 16.4988V19.4988C0 21.9832 2.01562 23.9988 4.5 23.9988H16.5C18.9844 23.9988 21 21.9832 21 19.4988V16.4988C21 15.6691 20.3297 14.9988 19.5 14.9988C18.6703 14.9988 18 15.6691 18 16.4988V19.4988C18 20.3285 17.3297 20.9988 16.5 20.9988H4.5C3.67031 20.9988 3 20.3285 3 19.4988V16.4988Z" fill={color} />
      </g>
      <defs>
        <clipPath id="clip0_1706_6017">
          <rect width={21 * sizeMultiplier} height={24 * sizeMultiplier} fill="white" />
        </clipPath>
      </defs>
    </svg>)
}

export function MailSVG({ sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg height={800 * sizeMultiplier} width={800 * sizeMultiplier} version="1.1" id="_x32_" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"
      viewBox="0 0 512 512" xmlSpace="preserve">
      <g>
        <path fill={color} d="M440.917,67.925H71.083C31.827,67.925,0,99.752,0,139.008v233.984c0,39.256,31.827,71.083,71.083,71.083
        h369.834c39.255,0,71.083-31.827,71.083-71.083V139.008C512,99.752,480.172,67.925,440.917,67.925z M178.166,321.72l-99.54,84.92
        c-7.021,5.992-17.576,5.159-23.567-1.869c-5.992-7.021-5.159-17.576,1.87-23.567l99.54-84.92c7.02-5.992,17.574-5.159,23.566,1.87
        C186.027,305.174,185.194,315.729,178.166,321.72z M256,289.436c-13.314-0.033-26.22-4.457-36.31-13.183l0.008,0.008l-0.032-0.024
        c0.008,0.008,0.017,0.008,0.024,0.016L66.962,143.694c-6.98-6.058-7.723-16.612-1.674-23.583c6.057-6.98,16.612-7.723,23.582-1.674
        l152.771,132.592c3.265,2.906,8.645,5.004,14.359,4.971c5.706,0.017,10.995-2.024,14.44-5.028l0.074-0.065l152.615-132.469
        c6.971-6.049,17.526-5.306,23.583,1.674c6.048,6.97,5.306,17.525-1.674,23.583l-152.77,132.599
        C282.211,284.929,269.322,289.419,256,289.436z M456.948,404.771c-5.992,7.028-16.547,7.861-23.566,1.869l-99.54-84.92
        c-7.028-5.992-7.861-16.546-1.869-23.566c5.991-7.029,16.546-7.861,23.566-1.87l99.54,84.92
        C462.107,387.195,462.94,397.75,456.948,404.771z"/>
      </g>
    </svg>
  )
}


export function UserSVG({ sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg fill={color} version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"
      height={800 * sizeMultiplier} width={800 * sizeMultiplier} viewBox="0 0 45.532 45.532"
      xmlSpace="preserve">
      <g>
        <path d="M22.766,0.001C10.194,0.001,0,10.193,0,22.766s10.193,22.765,22.766,22.765c12.574,0,22.766-10.192,22.766-22.765
		S35.34,0.001,22.766,0.001z M22.766,6.808c4.16,0,7.531,3.372,7.531,7.53c0,4.159-3.371,7.53-7.531,7.53
		c-4.158,0-7.529-3.371-7.529-7.53C15.237,10.18,18.608,6.808,22.766,6.808z M22.761,39.579c-4.149,0-7.949-1.511-10.88-4.012
		c-0.714-0.609-1.126-1.502-1.126-2.439c0-4.217,3.413-7.592,7.631-7.592h8.762c4.219,0,7.619,3.375,7.619,7.592
		c0,0.938-0.41,1.829-1.125,2.438C30.712,38.068,26.911,39.579,22.761,39.579z"/>
      </g>
    </svg>
  )
}

export function PlusSVG({ sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
      <svg height={`${800 * sizeMultiplier}`} width={`${800 * sizeMultiplier}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 12H20M12 4V20" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
  )
}

