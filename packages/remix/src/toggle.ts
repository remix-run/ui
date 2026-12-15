import {
  toggle as togglePrimitive,
  toggleGroup as toggleGroupPrimitive,
} from "@ui-sdk/core/toggle"
import {
  createToggleGroupContext,
  withToggleGroup,
  withToolbarScope,
} from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Keep a button pressed, or group toggles with a shared value and arrow-key navigation.
 * @experimental
 */
const createToggle = /* @__PURE__ */ bindPrimitive(togglePrimitive, {
  setup: (scope, options) =>
    withToolbarScope(scope, withToggleGroup(scope, options)),
})
/**
 * Group toggle buttons for single or multiple selection.
 * @experimental
 */
const createToggleGroup = /* @__PURE__ */ bindPrimitive(toggleGroupPrimitive, {
  context: createToggleGroupContext,
  setup: withToolbarScope,
})

export { createToggle, createToggleGroup }
export {
  createToggleController,
  createToggleGroupController,
} from "@ui-sdk/core/toggle"
export type {
  ToggleApi,
  ToggleChangeOptions,
  ToggleController,
  ToggleGroupApi,
  ToggleGroupChangeOptions,
  ToggleGroupController,
  ToggleGroupOptions,
  ToggleGroupOrientation,
  ToggleGroupPrimitive,
  ToggleGroupState,
  ToggleGroupValueChangeReason,
  ToggleIconProps,
  ToggleIconState,
  ToggleOptions,
  TogglePressedChangeReason,
  TogglePressedState,
  TogglePrimitive,
  ToggleState,
} from "@ui-sdk/core/toggle"
