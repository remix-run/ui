import { scrollArea as scrollAreaPrimitive } from "@ui-sdk/core/scroll-area"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createScrollArea = /* @__PURE__ */ createPrimitiveFactory(scrollAreaPrimitive)

export { createScrollArea }
export { createScrollAreaController } from "@ui-sdk/core/scroll-area"
export type * from "@ui-sdk/core/scroll-area"
