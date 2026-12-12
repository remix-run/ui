import {
  toggle as togglePrimitive,
  toggleGroup as toggleGroupPrimitive,
} from "@ui-sdk/core/toggle"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Keep a button pressed, or group toggles with a shared value and arrow-key navigation.
 * @experimental
 */
const createToggle = /* @__PURE__ */ createPrimitiveFactory(togglePrimitive)
/**
 * Group toggle buttons for single or multiple selection.
 * @experimental
 */
const createToggleGroup =
  /* @__PURE__ */ createPrimitiveFactory(toggleGroupPrimitive)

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
  TogglePrimitive,
  ToggleState,
} from "@ui-sdk/core/toggle"
