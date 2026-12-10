import { tooltip as tooltipPrimitive } from "@ui-sdk/core/tooltip"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(tooltipPrimitive)

export const { Context, trigger, content, Present, State, useHandle } = parts

export { createTooltipController, tooltipPreset } from "@ui-sdk/core/tooltip"
export type * from "@ui-sdk/core/tooltip"
