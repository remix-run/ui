import { dateInput as dateInputPrimitive } from "@ui-sdk/core/date-input"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(dateInputPrimitive)

export const { Context, root, segment, hiddenInput, Present, State, useHandle } = parts

export { createDateInputController } from "@ui-sdk/core/date-input"
export type * from "@ui-sdk/core/date-input"
