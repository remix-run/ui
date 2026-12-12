import {
  checkbox as checkboxPrimitive,
  checkboxGroup as checkboxGroupPrimitive,
} from "@ui-sdk/core/checkbox"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Choose one or more options, individually or as a group.
 * @experimental
 */
const createCheckbox = /* @__PURE__ */ createPrimitiveFactory(checkboxPrimitive)
/**
 * Control several checkboxes as a single set of values.
 * @experimental
 */
const createCheckboxGroup = /* @__PURE__ */ createPrimitiveFactory(
  checkboxGroupPrimitive
)

export { createCheckbox, createCheckboxGroup }
export {
  createCheckboxController,
  createCheckboxGroupController,
} from "@ui-sdk/core/checkbox"
export type {
  CheckboxApi,
  CheckboxChangeOptions,
  CheckboxCheckedChangeReason,
  CheckboxController,
  CheckboxGroupApi,
  CheckboxGroupChangeOptions,
  CheckboxGroupController,
  CheckboxGroupOptions,
  CheckboxGroupPrimitive,
  CheckboxGroupState,
  CheckboxGroupValueChangeReason,
  CheckboxIndicatorProps,
  CheckboxIndicatorState,
  CheckboxOptions,
  CheckboxPrimitive,
  CheckboxState,
  CheckedState,
} from "@ui-sdk/core/checkbox"
