import { meter as meterPrimitive } from "@ui-sdk/core/meter"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(meterPrimitive)

export const { Context, root, track, indicator, label, value, Present, State, useHandle } = parts
export type * from "@ui-sdk/core/meter"
