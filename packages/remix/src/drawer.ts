import { drawer as drawerPrimitive } from "@ui-sdk/core/drawer"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(drawerPrimitive)

export const { Context, trigger, title, description, close, shortcut, backdrop, viewport, content, handle, outlet, Present, State, useHandle } = parts

export { createDrawerController, sheetPhysics } from "@ui-sdk/core/drawer"
export type * from "@ui-sdk/core/drawer"
