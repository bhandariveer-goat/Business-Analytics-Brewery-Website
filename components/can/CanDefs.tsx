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
        {/* Cylinder light falloff: darker at both edges, lit slightly left of center, a cool sky bounce on the right rim. */}
        <linearGradient id={DEF.shade} x1="3" y1="0" x2="117" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#06111f" stopOpacity="0.55" />
          <stop offset="0.04" stopColor="#06111f" stopOpacity="0.3" />
          <stop offset="0.12" stopColor="#06111f" stopOpacity="0.08" />
          <stop offset="0.3" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="0.5" stopColor="#06111f" stopOpacity="0" />
          <stop offset="0.72" stopColor="#06111f" stopOpacity="0.1" />
          <stop offset="0.86" stopColor="#06111f" stopOpacity="0.26" />
          <stop offset="0.93" stopColor="#bcd3e3" stopOpacity="0.18" />
          <stop offset="0.975" stopColor="#06111f" stopOpacity="0.4" />
          <stop offset="1" stopColor="#06111f" stopOpacity="0.62" />
        </linearGradient>
        {/* Studio specular: a crisp window highlight and a soft secondary bloom. */}
        <linearGradient id={DEF.spec} x1="3" y1="0" x2="117" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0.14" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.2" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="0.235" stopColor="#ffffff" stopOpacity="0.62" />
          <stop offset="0.255" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="0.33" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="0.4" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.66" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.7" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="0.74" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        {/* Shoulder and base roll away from the light. */}
        <linearGradient id={DEF.vshade} x1="0" y1="9" x2="0" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#06111f" stopOpacity="0.25" />
          <stop offset="0.07" stopColor="#06111f" stopOpacity="0.14" />
          <stop offset="0.11" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="0.16" stopColor="#06111f" stopOpacity="0" />
          <stop offset="0.86" stopColor="#06111f" stopOpacity="0" />
          <stop offset="0.93" stopColor="#06111f" stopOpacity="0.16" />
          <stop offset="1" stopColor="#06111f" stopOpacity="0.4" />
        </linearGradient>
        {/* Brushed aluminum for the neck and base. */}
        <linearGradient id={DEF.metal} x1="3" y1="0" x2="117" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6f7782" />
          <stop offset="0.1" stopColor="#aab2bb" />
          <stop offset="0.2" stopColor="#e9edf1" />
          <stop offset="0.25" stopColor="#ffffff" />
          <stop offset="0.32" stopColor="#c9d0d7" />
          <stop offset="0.5" stopColor="#b3bbc4" />
          <stop offset="0.7" stopColor="#d6dce2" />
          <stop offset="0.85" stopColor="#8e97a2" />
          <stop offset="0.94" stopColor="#c3ccd6" />
          <stop offset="1" stopColor="#5f6772" />
        </linearGradient>
        <linearGradient id={DEF.lid} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8c949e" />
          <stop offset="0.28" stopColor="#f4f6f8" />
          <stop offset="0.45" stopColor="#d3d8de" />
          <stop offset="0.75" stopColor="#c0c6cd" />
          <stop offset="1" stopColor="#808893" />
        </linearGradient>
        <linearGradient id={DEF.lidInner} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a5acb5" />
          <stop offset="1" stopColor="#dfe3e7" />
        </linearGradient>
        <radialGradient id={DEF.drop} cx="0.38" cy="0.32" r="0.7">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffffff" stopOpacity="0.25" />
          <stop offset="0.75" stopColor="#0b1a30" stopOpacity="0.08" />
          <stop offset="1" stopColor="#0b1a30" stopOpacity="0.3" />
        </radialGradient>
        <radialGradient id={DEF.shadow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#0b1a30" stopOpacity="0.42" />
          <stop offset="0.45" stopColor="#0b1a30" stopOpacity="0.16" />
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
