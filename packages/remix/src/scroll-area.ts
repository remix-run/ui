import { scrollArea as scrollAreaPrimitive } from "@ui-sdk/core/scroll-area"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(scrollAreaPrimitive)

export const { Context, root, viewport, content, scrollbar, thumb, corner, scrollToEnd, Present, State, useHandle } = parts

export { createScrollAreaController } from "@ui-sdk/core/scroll-area"
export type * from "@ui-sdk/core/scroll-area"
