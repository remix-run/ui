import { radioGroup as radioGroupPrimitive } from "@ui-sdk/core/radio"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(radioGroupPrimitive)

export const { Context, group, root, input, indicator, Present, State, useHandle } = parts

export { createRadioGroupController } from "@ui-sdk/core/radio"
export type * from "@ui-sdk/core/radio"
