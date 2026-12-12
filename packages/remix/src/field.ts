import {
  field as fieldPrimitive,
  fieldGroup as fieldGroupPrimitive,
  fieldSet as fieldSetPrimitive,
} from "@ui-sdk/core/field"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Connect a form control to its label, description, and validation errors.
 * @experimental
 */
const createField = /* @__PURE__ */ createPrimitiveFactory(fieldPrimitive)
/**
 * Share form options across related fields.
 * @experimental
 */
const createFieldGroup =
  /* @__PURE__ */ createPrimitiveFactory(fieldGroupPrimitive)
/**
 * Name related controls with a legend and disable them together.
 * @experimental
 */
const createFieldSet = /* @__PURE__ */ createPrimitiveFactory(fieldSetPrimitive)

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
