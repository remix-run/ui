import {
  input as inputPrimitive,
  inputGroup as inputGroupPrimitive,
} from "@ui-sdk/core/input"
import { withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"
import { syncControlledValue } from "./text-control"

/**
 * Enter text, add a clear button, and connect the value to your form or state.
 * @experimental
 */
const createInput = /* @__PURE__ */ bindPrimitive(inputPrimitive, {
  parts: {
    root: {
      bind: syncControlledValue,
      fieldControl: true,
      toolbarItem: "input",
    },
  },
  setup: withFieldOptions,
})
/**
 * Place controls and labels beside an input in a shared container.
 * @experimental
 */
const createInputGroup = /* @__PURE__ */ bindPrimitive(inputGroupPrimitive)

export { createInput, createInputGroup }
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
