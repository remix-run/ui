import { menubar as menubarPrimitive } from "@ui-sdk/core/menubar"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive"

/**
 * Move between an application’s menus with one tab stop.
 * @experimental
 */
const createMenubar = /* @__PURE__ */ createPrimitiveFactory(menubarPrimitive)
/**
 * Add horizontal menu navigation to a single container.
 * @experimental
 */
const menubar = /* @__PURE__ */ createRootMixin(menubarPrimitive)

export { createMenubar, menubar }
export { createMenubarController } from "@ui-sdk/core/menubar"
export type {
  MenubarApi,
  MenubarController,
  MenubarMember,
  MenubarOptions,
  MenubarOrientation,
  MenubarPrimitive,
  MenubarState,
} from "@ui-sdk/core/menubar"
