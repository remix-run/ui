import { radioGroup as radioGroupPrimitive } from "@ui-sdk/core/radio"
import { createRadioGroupContext, withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Choose one option, move the selection with arrow keys, and submit it with a form.
 * @experimental
 */
const createRadioGroup = /* @__PURE__ */ bindPrimitive(radioGroupPrimitive, {
  parts: { group: { fieldControl: true }, root: { fieldControl: "own" } },
  children: { root: { indicator: "indicator" } },
  context: createRadioGroupContext,
  formInput: "radio",
  setup: withFieldOptions,
})

export { createRadioGroup }
export { createRadioGroupController } from "@ui-sdk/core/radio"
export type {
  RadioGroupApi,
  RadioGroupChangeOptions,
  RadioGroupController,
  RadioGroupOptions,
  RadioGroupPrimitive,
  RadioGroupState,
  RadioGroupValueChangeReason,
  RadioIndicatorProps,
  RadioIndicatorState,
  RadioProps,
  RadioState,
} from "@ui-sdk/core/radio"
