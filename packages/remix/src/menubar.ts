import { menubar as menubarPrimitive } from "@ui-sdk/core/menubar"
import { createMenubarContext } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Move between an application’s menus with one tab stop.
 * @experimental
 */
const createMenubar = /* @__PURE__ */ bindPrimitive(menubarPrimitive, {
  context: createMenubarContext,
})

export { createMenubar }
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
