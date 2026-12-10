import { radioGroup as radioGroupPrimitive } from "@ui-sdk/core/radio"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createRadioGroup = /* @__PURE__ */ createPrimitiveFactory(radioGroupPrimitive)

export { createRadioGroup }
export { createRadioGroupController } from "@ui-sdk/core/radio"
export type * from "@ui-sdk/core/radio"
