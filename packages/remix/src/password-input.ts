import { passwordInput as passwordInputPrimitive } from "@ui-sdk/core/password-input"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Enter a password, show or hide it, and use it in a native form.
 * @experimental
 */
const createPasswordInput = /* @__PURE__ */ createPrimitiveFactory(
  passwordInputPrimitive
)

export { createPasswordInput }
export { createPasswordInputController } from "@ui-sdk/core/password-input"
export type {
  InputValueChangeReason,
  PasswordInputController,
  PasswordInputOptions,
  PasswordInputPrimitive,
  PasswordInputState,
  PasswordInputVisibleChangeReason,
} from "@ui-sdk/core/password-input"
