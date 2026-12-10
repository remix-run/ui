import { tooltip as tooltipPrimitive } from "@ui-sdk/core/tooltip"
import { tooltipArrow, tooltipShortcut } from "@ui-sdk/core/renderer"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createTooltip = /* @__PURE__ */ createPrimitiveFactory(tooltipPrimitive, {
  features: [tooltipArrow, tooltipShortcut],
})

export { createTooltip }
export { createTooltipController, tooltipPreset } from "@ui-sdk/core/tooltip"
export type * from "@ui-sdk/core/tooltip"
