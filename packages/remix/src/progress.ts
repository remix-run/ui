import { progress as progressPrimitive } from "@ui-sdk/core/progress"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(progressPrimitive)

export const { Context, root, track, indicator, label, value, Present, State, useHandle } = parts
export type * from "@ui-sdk/core/progress"
