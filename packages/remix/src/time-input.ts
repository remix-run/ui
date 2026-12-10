import { timeInput as timeInputPrimitive } from "@ui-sdk/core/time-input"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(timeInputPrimitive)

export const { Context, root, segment, hiddenInput, Present, State, useHandle } = parts

export { createTimeInputController } from "@ui-sdk/core/time-input"
export type * from "@ui-sdk/core/time-input"
