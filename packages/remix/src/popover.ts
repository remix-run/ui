import { popover as popoverPrimitive } from "@ui-sdk/core/popover"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createPopover = /* @__PURE__ */ createPrimitiveFactory(popoverPrimitive)

export { createPopover }
export { createPopoverController, popoverPreset } from "@ui-sdk/core/popover"
export type * from "@ui-sdk/core/popover"
