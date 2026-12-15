import { textarea as textareaPrimitive } from "@ui-sdk/core/input"
import { withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"
import { syncControlledValue } from "./text-control"

/**
 * Enter multiple lines of text, grow the field as you type, and connect it to a form.
 * @experimental
 */
const createTextarea = /* @__PURE__ */ bindPrimitive(textareaPrimitive, {
  parts: { root: { bind: syncControlledValue, fieldControl: true } },
  setup: withFieldOptions,
})

export { createTextarea }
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
