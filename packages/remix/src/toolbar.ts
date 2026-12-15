import { toolbar as toolbarPrimitive } from "@ui-sdk/core/toolbar"
import { createToolbarContext } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Give buttons, toggles, menus and fields one tab stop with arrow-key navigation.
 * @experimental
 */
const createToolbar = /* @__PURE__ */ bindPrimitive(toolbarPrimitive, {
  children: { group: { button: "button", link: "link", input: "input" } },
  context: createToolbarContext,
})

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
