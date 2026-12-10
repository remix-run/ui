import { hoverCard as hoverCardPrimitive } from "@ui-sdk/core/hover-card"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createHoverCard = /* @__PURE__ */ createPrimitiveFactory(hoverCardPrimitive)

export { createHoverCard }
export { createHoverCardController, hoverCardPreset } from "@ui-sdk/core/hover-card"
export type * from "@ui-sdk/core/hover-card"
