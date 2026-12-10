import { tokenInput as tokenInputPrimitive } from "@ui-sdk/core/token-input"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(tokenInputPrimitive)

export const { Context, root, editor, token, tokenRemove, formInput, Present, State, useHandle } = parts

export { createTokenInputController, defaultCodec, fromText, toLabel, toText } from "@ui-sdk/core/token-input"
export type * from "@ui-sdk/core/token-input"
