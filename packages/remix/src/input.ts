import { input as inputPrimitive, inputGroup as inputGroupPrimitive } from "@ui-sdk/core/input"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive.tsx"

const createInput = /* @__PURE__ */ createPrimitiveFactory(inputPrimitive)
const createInputGroup = /* @__PURE__ */ createPrimitiveFactory(inputGroupPrimitive)
const input = /* @__PURE__ */ createRootMixin(inputPrimitive)

export { createInput, createInputGroup, input }
export { createInputController } from "@ui-sdk/core/input"
export type * from "@ui-sdk/core/input"
