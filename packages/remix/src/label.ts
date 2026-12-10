import { label as labelPrimitive } from "@ui-sdk/core/label"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(labelPrimitive)

export const { Context, root, Present, State, useHandle } = parts
export type * from "@ui-sdk/core/label"
