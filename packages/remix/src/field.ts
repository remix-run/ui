import { field as fieldPrimitive, fieldGroup as fieldGroupPrimitive, fieldSet as fieldSetPrimitive } from "@ui-sdk/core/field"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createField = /* @__PURE__ */ createPrimitiveFactory(fieldPrimitive)
const createFieldGroup = /* @__PURE__ */ createPrimitiveFactory(fieldGroupPrimitive)
const createFieldSet = /* @__PURE__ */ createPrimitiveFactory(fieldSetPrimitive)

export { createField, createFieldGroup, createFieldSet }
export type * from "@ui-sdk/core/field"
