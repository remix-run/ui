import { passwordInput as passwordInputPrimitive } from "@ui-sdk/core/password-input"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(passwordInputPrimitive)

export const { Context, root, control, toggle, Present, State, useHandle } = parts

export { createPasswordInputController } from "@ui-sdk/core/password-input"
export type * from "@ui-sdk/core/password-input"
