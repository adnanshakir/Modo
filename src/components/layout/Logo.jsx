import React from "react";

const Logo = () => {
  return (
    <svg
      width={40}
      height={40}
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Rounded background */}
      <rect width="40" height="40" rx="10" fill="#000" />

      {/* Sharp M - Centered */}
      <path
        d="
      M11 28
      V12
      H14
      L20 20
      L26 12
      H29
      V28
      H26
      V17
      L20 25
      L14 17
      V28
      Z
    "
        fill="#fff"
      />
    </svg>
  );
};

export default Logo;
