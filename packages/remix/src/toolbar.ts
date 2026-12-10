import { toolbar as toolbarPrimitive } from "@ui-sdk/core/toolbar"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(toolbarPrimitive)

export const { Context, root, button, link, input, group, separator, Present, State, useHandle } = parts

export { createToolbarController } from "@ui-sdk/core/toolbar"
export type * from "@ui-sdk/core/toolbar"
