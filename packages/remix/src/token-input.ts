import { tokenInput as tokenInputPrimitive } from "@ui-sdk/core/token-input"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createTokenInput = /* @__PURE__ */ createPrimitiveFactory(tokenInputPrimitive)

export { createTokenInput }
export { createTokenInputController, defaultCodec, fromText, toLabel, toText } from "@ui-sdk/core/token-input"
export type * from "@ui-sdk/core/token-input"
