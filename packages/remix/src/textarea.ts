import { textarea as textareaPrimitive } from "@ui-sdk/core/input"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(textareaPrimitive)

export const { Context, root, Present, State, useHandle } = parts

export { createInputController } from "@ui-sdk/core/input"
export type * from "@ui-sdk/core/input"
