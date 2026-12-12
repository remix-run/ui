import {
  input as inputPrimitive,
  inputGroup as inputGroupPrimitive,
} from "@ui-sdk/core/input"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive"

/**
 * Enter text, add a clear button, and connect the value to your form or state.
 * @experimental
 */
const createInput = /* @__PURE__ */ createPrimitiveFactory(inputPrimitive)
/**
 * Place controls and labels beside an input in a shared container.
 * @experimental
 */
const createInputGroup =
  /* @__PURE__ */ createPrimitiveFactory(inputGroupPrimitive)
/**
 * Bind a single-line text field directly to an input.
 * @experimental
 */
const input = /* @__PURE__ */ createRootMixin(inputPrimitive)

export { createInput, createInputGroup, input }
export { createInputController } from "@ui-sdk/core/input"
export type {
  InputController,
  InputGroupOptions,
  InputGroupPrimitive,
  InputGroupState,
  InputOptions,
  InputPrimitive,
  InputProps,
  InputState,
  InputValueChangeReason,
  TextareaOptions,
  TextareaPrimitive,
  TextareaProps,
  TextareaState,
  TextareaSubmitDetails,
} from "@ui-sdk/core/input"
