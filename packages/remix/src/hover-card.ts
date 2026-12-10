import { hoverCard as hoverCardPrimitive } from "@ui-sdk/core/hover-card"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(hoverCardPrimitive)

export const { Context, trigger, content, arrow, Present, State, useHandle } = parts

export { createHoverCardController, hoverCardPreset } from "@ui-sdk/core/hover-card"
export type * from "@ui-sdk/core/hover-card"
