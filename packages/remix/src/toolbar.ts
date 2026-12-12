import { toolbar as toolbarPrimitive } from "@ui-sdk/core/toolbar"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Give buttons, toggles, menus and fields one tab stop with arrow-key navigation.
 * @experimental
 */
const createToolbar = /* @__PURE__ */ createPrimitiveFactory(toolbarPrimitive)

export { createToolbar }
export { createToolbarController } from "@ui-sdk/core/toolbar"
export type {
  ToolbarApi,
  ToolbarButtonProps,
  ToolbarButtonState,
  ToolbarController,
  ToolbarGroupProps,
  ToolbarGroupState,
  ToolbarInputProps,
  ToolbarInputState,
  ToolbarLinkState,
  ToolbarOptions,
  ToolbarOrientation,
  ToolbarPrimitive,
  ToolbarState,
  ToolbarSeparatorState,
} from "@ui-sdk/core/toolbar"
