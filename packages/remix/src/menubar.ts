import { menubar as menubarPrimitive } from "@ui-sdk/core/menubar"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(menubarPrimitive)

export const { Context, root, Present, State, useHandle } = parts

export { createMenubarController } from "@ui-sdk/core/menubar"
export type * from "@ui-sdk/core/menubar"
