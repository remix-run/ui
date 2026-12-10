import { passwordInput as passwordInputPrimitive } from "@ui-sdk/core/password-input"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createPasswordInput = /* @__PURE__ */ createPrimitiveFactory(passwordInputPrimitive)

export { createPasswordInput }
export { createPasswordInputController } from "@ui-sdk/core/password-input"
export type * from "@ui-sdk/core/password-input"
