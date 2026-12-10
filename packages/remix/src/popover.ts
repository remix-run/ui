import { popover as popoverPrimitive } from "@ui-sdk/core/popover"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(popoverPrimitive)

export const { Context, trigger, content, viewport, title, description, close, arrow, shortcut, Present, State, useHandle } = parts

export { createPopoverController, popoverPreset } from "@ui-sdk/core/popover"
export type * from "@ui-sdk/core/popover"
