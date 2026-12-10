import { button as buttonPrimitive } from "@ui-sdk/core/button"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(buttonPrimitive)

export const { Context, root, Present, State, useHandle } = parts
export type * from "@ui-sdk/core/button"
