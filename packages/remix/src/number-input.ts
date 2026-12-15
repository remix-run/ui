import { numberInput as numberInputPrimitive } from "@ui-sdk/core/number-input"
import { withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Enter numbers, step through values, and format them for a locale.
 * @experimental
 */
const createNumberInput = /* @__PURE__ */ bindPrimitive(numberInputPrimitive, {
  parts: { control: { fieldControl: true, toolbarItem: "input" } },
  formInput: "hidden-input",
  setup: withFieldOptions,
})

export { createNumberInput }
export { createNumberInputController } from "@ui-sdk/core/number-input"
export type {
  NumberInputApi,
  NumberInputButtonProps,
  NumberInputButtonState,
  NumberInputChangeOptions,
  NumberInputController,
  NumberInputOptions,
  NumberInputPrimitive,
  NumberInputScrubAreaProps,
  NumberInputState,
  NumberInputValueChangeReason,
} from "@ui-sdk/core/number-input"
