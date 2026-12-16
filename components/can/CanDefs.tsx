import { CAN_OUTLINE, DEF } from "./geometry";

/**
 * Gradients and clip paths shared by every can, carrier and crest on the page.
 * Rendered once in the root layout so they are never inside a hidden route
 * (a gradient inside a `display: none` subtree stops working in Chrome).
 */
export function CanDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      <defs>
        {/* Soft matte cylinder: dark edges, a wide low highlight left of center. */}
        <linearGradient id={DEF.shade} x1="3" y1="0" x2="117" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0b1a30" stopOpacity="0.42" />
          <stop offset="0.07" stopColor="#0b1a30" stopOpacity="0.16" />
          <stop offset="0.2" stopColor="#ffffff" stopOpacity="0.02" />
          <stop offset="0.3" stopColor="#ffffff" stopOpacity="0.2" />
          <stop offset="0.38" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="0.62" stopColor="#0b1a30" stopOpacity="0" />
          <stop offset="0.86" stopColor="#0b1a30" stopOpacity="0.12" />
          <stop offset="1" stopColor="#0b1a30" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={DEF.lid} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a7adb4" />
          <stop offset="0.35" stopColor="#eef0f2" />
          <stop offset="0.7" stopColor="#c9ced3" />
          <stop offset="1" stopColor="#9aa1a9" />
        </linearGradient>
        <radialGradient id={DEF.shadow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#13294B" stopOpacity="0.28" />
          <stop offset="1" stopColor="#13294B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={DEF.carrierShade} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.22" />
          <stop offset="0.08" stopColor="#000" stopOpacity="0.04" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.03" />
          <stop offset="0.92" stopColor="#000" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0.24" />
        </linearGradient>
        <clipPath id={DEF.clip} clipPathUnits="userSpaceOnUse">
          <path d={CAN_OUTLINE} />
        </clipPath>
        <path id={DEF.crestTop} d="M 22 100 A 78 78 0 0 1 178 100" />
        <path id={DEF.crestBottom} d="M 14 100 A 86 86 0 0 0 186 100" />
      </defs>
    </svg>
  );
}
