import { numberInput as numberInputPrimitive } from "@ui-sdk/core/number-input"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(numberInputPrimitive)

export const { Context, root, group, control, increment, decrement, scrubArea, scrubAreaCursor, hiddenInput, Present, State, useHandle } = parts

export { createNumberInputController } from "@ui-sdk/core/number-input"
export type * from "@ui-sdk/core/number-input"
