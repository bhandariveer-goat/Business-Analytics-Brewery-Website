/** Shared can geometry. Every can is drawn in a 120 x 224 box. */

export const CAN_W = 120;
export const CAN_H = 224;

/** Outline of the whole can, from the lid edge down to the base. */
export const CAN_OUTLINE =
  "M12 9 C12 14.5 3 16 3 25 L3 203 C3 208.5 6 212 10 214.5 L12 217 Q60 223.5 108 217 L110 214.5 C114 212 117 208.5 117 203 L117 25 C117 16 108 14.5 108 9 Z";

/** The printed label area sits between the neck and the base. */
export const LABEL_TOP = 25;
export const LABEL_BOTTOM = 203;

/** IDs of the shared SVG defs rendered once in the root layout (see CanDefs). */
export const DEF = {
  shade: "mbb-can-shade",
  lid: "mbb-can-lid",
  shadow: "mbb-can-shadow",
  clip: "mbb-can-clip",
  crestTop: "mbb-crest-top-arc",
  crestBottom: "mbb-crest-bottom-arc",
  carrierShade: "mbb-carrier-shade",
  spec: "mbb-can-spec",
  vshade: "mbb-can-vshade",
  metal: "mbb-can-metal",
  lidInner: "mbb-can-lid-inner",
  drop: "mbb-can-drop",
} as const;
