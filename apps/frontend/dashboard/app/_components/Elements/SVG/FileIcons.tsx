export function MeshFile({
  sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={sizeMultiplier * 11}
      height={sizeMultiplier * 11}
      viewBox="0 0 11 11"
      fill="none"
    >
      <path
        d="M5.1014 0.611585C5.38312 0.50968 5.69119 0.50968 5.97494 0.611585L9.86633 2.00972C10.3811 2.19518 10.7257 2.68636 10.7257 3.23869V8.18718C10.7257 8.73746 10.3811 9.23068 9.86431 9.41615L5.97291 10.8143C5.69119 10.9162 5.38312 10.9162 5.09938 10.8143L1.20798 9.41615C0.693183 9.23068 0.348633 8.7395 0.348633 8.18718V3.23869C0.348633 2.6884 0.693183 2.19518 1.21001 2.00972L5.1014 0.611585ZM5.53716 1.84056L2.01666 3.10417L5.53716 4.36779L9.05765 3.10417L5.53716 1.84056ZM6.18572 9.35297L9.42855 8.18922V4.3576L6.18572 5.52135V9.35297Z"
        fill={color}
      />
    </svg>
  );
}

export function MeshFileIcon() {
  return (
    <div
      style={{
        backgroundColor: "#2A75F3",
        width: "fit-content",
        height: "fit-content",
        padding: "4px",
        paddingBottom: "1px",
        borderRadius: "5px",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "10px",
      }}
      className="icon-container"
    >
      <MeshFile sizeMultiplier={1.5} color={"#FFF"} />
    </div>
  );
}

export function ImageFile({
  sizeMultiplier,
  color,
}: {
  sizeMultiplier: number;
  color: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={sizeMultiplier * 11}
      height={sizeMultiplier * 11}
      viewBox="0 0 9 9"
      fill="none"
    >
      <g clipPath="url(#clip0_1570_3364)">
        <path
          d="M7.875 1.40625C8.02969 1.40625 8.15625 1.53281 8.15625 1.6875V7.30898L8.06836 7.19473L5.67773 4.10098C5.59863 3.99727 5.47383 3.9375 5.34375 3.9375C5.21367 3.9375 5.09062 3.99727 5.00977 4.10098L3.55078 5.98887L3.01465 5.23828C2.93555 5.12754 2.80898 5.0625 2.67188 5.0625C2.53477 5.0625 2.4082 5.12754 2.3291 5.24004L0.922852 7.20879L0.84375 7.31777V7.3125V1.6875C0.84375 1.53281 0.970312 1.40625 1.125 1.40625H7.875ZM1.125 0.5625C0.504492 0.5625 0 1.06699 0 1.6875V7.3125C0 7.93301 0.504492 8.4375 1.125 8.4375H7.875C8.49551 8.4375 9 7.93301 9 7.3125V1.6875C9 1.06699 8.49551 0.5625 7.875 0.5625H1.125ZM2.53125 3.9375C2.64205 3.9375 2.75177 3.91568 2.85414 3.87327C2.95651 3.83087 3.04952 3.76872 3.12787 3.69037C3.20622 3.61202 3.26837 3.51901 3.31077 3.41664C3.35318 3.31427 3.375 3.20455 3.375 3.09375C3.375 2.98295 3.35318 2.87323 3.31077 2.77086C3.26837 2.66849 3.20622 2.57548 3.12787 2.49713C3.04952 2.41878 2.95651 2.35663 2.85414 2.31423C2.75177 2.27182 2.64205 2.25 2.53125 2.25C2.42045 2.25 2.31073 2.27182 2.20836 2.31423C2.10599 2.35663 2.01298 2.41878 1.93463 2.49713C1.85628 2.57548 1.79413 2.66849 1.75173 2.77086C1.70932 2.87323 1.6875 2.98295 1.6875 3.09375C1.6875 3.20455 1.70932 3.31427 1.75173 3.41664C1.79413 3.51901 1.85628 3.61202 1.93463 3.69037C2.01298 3.76872 2.10599 3.83087 2.20836 3.87327C2.31073 3.91568 2.42045 3.9375 2.53125 3.9375Z"
          fill="white"
        />
      </g>
      <defs>
        <clipPath id="clip0_1570_3364">
          <rect width="9" height="9" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function ImageFileIcon() {
  return (
    <div
      style={{
        backgroundColor: "#d82626",
        width: "fit-content",
        height: "fit-content",
        padding: "4px",
        paddingBottom: "1px",
        borderRadius: "5px",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "10px",
      }}
      className="icon-container"
    >
      <ImageFile sizeMultiplier={1.5} color={"#FFF"} />
    </div>
  );
}