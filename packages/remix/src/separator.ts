import { separator as separatorPrimitive } from "@ui-sdk/core/separator"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(separatorPrimitive)

export const { Context, root, Present, State, useHandle } = parts
export type * from "@ui-sdk/core/separator"
