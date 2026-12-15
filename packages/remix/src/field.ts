import {
  field as fieldPrimitive,
  fieldGroup as fieldGroupPrimitive,
  fieldSet as fieldSetPrimitive,
} from "@ui-sdk/core/field"
import { createFieldContext } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Connect a form control to its label, description, and validation errors.
 * @experimental
 */
const createField = /* @__PURE__ */ bindPrimitive(fieldPrimitive, {
  context: createFieldContext,
})
/**
 * Share form options across related fields.
 * @experimental
 */
const createFieldGroup = /* @__PURE__ */ bindPrimitive(fieldGroupPrimitive)
/**
 * Name related controls with a legend and disable them together.
 * @experimental
 */
const createFieldSet = /* @__PURE__ */ bindPrimitive(fieldSetPrimitive)

export { createField, createFieldGroup, createFieldSet }
export type {
  FieldApi,
  FieldDescriptionState,
  FieldErrorProps,
  FieldErrorState,
  FieldGroupPrimitive,
  FieldOptions,
  FieldPrimitive,
  FieldSetOptions,
  FieldSetPrimitive,
  FieldSetState,
  FieldState,
  ValidityKey,
} from "@ui-sdk/core/field"
