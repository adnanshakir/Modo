import React from "react";

const Logo = () => {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Rounded background: Covers the full 30x30 area */}
      <rect width="30" height="30" rx="8" fill="#000" />

      {/* Sharp M - Mathematically Centered */}
      <path
        d="
      M6 21
      V9
      H8.5
      L15 15.5
      L21.5 9
      H24
      V21
      H21.5
      V12.5
      L15 19
      L8.5 12.5
      V21
      H6
      Z
    "
        fill="#fff"
      />
    </svg>
  );
};

export default Logo;
