import React, { useId } from "react";
import "../../styles/brand-mark.css";

export default function BrandMark() {
  const leafMask = useId();
  return <span className="brand-mark" aria-hidden="true">
    <svg className="brand-mark-symbol" viewBox="0 0 56 50" fill="none" focusable="false">
      <defs><mask id={leafMask} maskUnits="userSpaceOnUse" x="0" y="0" width="56" height="50"><rect width="56" height="50" fill="white" /><path d="M16 47C23 34 34 22 47 12" stroke="black" strokeWidth="1.8" /><path d="M15 39C12 32 8 25 5 21" stroke="black" strokeWidth="1.1" /></mask></defs>
      <g mask={`url(#${leafMask})`} fill="currentColor">
        <path d="M21 43C14 33 18 21 27 15C35 9 45 7 54 5C53 17 50 29 43 36C37 43 28 45 21 43Z" />
        <path d="M17 40C7 37 3 29 3 17C11 19 17 25 18 32C18 35 18 38 17 40Z" opacity=".88" />
      </g>
      <path d="M16 47L19 42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
    <span>AGRO CENTENÁRIO</span>
  </span>;
}
