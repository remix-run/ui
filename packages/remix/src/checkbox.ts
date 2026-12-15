import {
  checkbox as checkboxPrimitive,
  checkboxGroup as checkboxGroupPrimitive,
} from "@ui-sdk/core/checkbox"
import {
  createCheckboxGroupContext,
  withCheckboxGroup,
  withFieldOptions,
} from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Choose one or more options, individually or as a group.
 * @experimental
 */
const createCheckbox = /* @__PURE__ */ bindPrimitive(checkboxPrimitive, {
  parts: { root: { fieldControl: "own" } },
  formInput: "input",
  setup: (scope, options) =>
    withFieldOptions(scope, withCheckboxGroup(scope, options), true),
})
/**
 * Control several checkboxes as a single set of values.
 * @experimental
 */
const createCheckboxGroup = /* @__PURE__ */ bindPrimitive(
  checkboxGroupPrimitive,
  {
    parts: { group: { fieldControl: true } },
    context: createCheckboxGroupContext,
    formInput: "group-input",
    setup: withFieldOptions,
  }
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
