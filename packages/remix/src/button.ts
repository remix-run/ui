import { button as buttonPrimitive } from "@ui-sdk/core/button"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive.tsx"

const createButton = /* @__PURE__ */ createPrimitiveFactory(buttonPrimitive)
const button = /* @__PURE__ */ createRootMixin(buttonPrimitive)

export { button, createButton }
export type * from "@ui-sdk/core/button"
