import {
  checkbox as checkboxPrimitive,
  checkboxGroup as checkboxGroupPrimitive,
} from "@ui-sdk/core/checkbox"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createCheckbox = /* @__PURE__ */ createPrimitiveFactory(checkboxPrimitive)
const createCheckboxGroup = /* @__PURE__ */ createPrimitiveFactory(
  checkboxGroupPrimitive
)

export { createCheckbox, createCheckboxGroup }
export {
  createCheckboxController,
  createCheckboxGroupController,
} from "@ui-sdk/core/checkbox"
export type * from "@ui-sdk/core/checkbox"
