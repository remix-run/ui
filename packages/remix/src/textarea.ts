import { textarea as textareaPrimitive } from "@ui-sdk/core/input"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive.tsx"

const createTextarea = /* @__PURE__ */ createPrimitiveFactory(textareaPrimitive)
const textarea = /* @__PURE__ */ createRootMixin(textareaPrimitive)

export { createTextarea, textarea }
export { createInputController } from "@ui-sdk/core/input"
export type * from "@ui-sdk/core/input"
