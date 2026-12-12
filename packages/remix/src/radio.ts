import { radioGroup as radioGroupPrimitive } from "@ui-sdk/core/radio"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Choose one option, move the selection with arrow keys, and submit it with a form.
 * @experimental
 */
const createRadioGroup =
  /* @__PURE__ */ createPrimitiveFactory(radioGroupPrimitive)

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
