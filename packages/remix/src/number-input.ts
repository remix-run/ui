import { numberInput as numberInputPrimitive } from "@ui-sdk/core/number-input"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createNumberInput = /* @__PURE__ */ createPrimitiveFactory(numberInputPrimitive)

export { createNumberInput }
export { createNumberInputController } from "@ui-sdk/core/number-input"
export type * from "@ui-sdk/core/number-input"
