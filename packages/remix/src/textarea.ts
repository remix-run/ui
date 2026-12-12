import { textarea as textareaPrimitive } from "@ui-sdk/core/input"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive"

/**
 * Enter multiple lines of text, grow the field as you type, and connect it to a form.
 * @experimental
 */
const createTextarea = /* @__PURE__ */ createPrimitiveFactory(textareaPrimitive)
/**
 * Bind a multiline text field directly to a textarea.
 * @experimental
 */
const textarea = /* @__PURE__ */ createRootMixin(textareaPrimitive)

export { createTextarea, textarea }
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
