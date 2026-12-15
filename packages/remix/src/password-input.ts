import { passwordInput as passwordInputPrimitive } from "@ui-sdk/core/password-input"
import { withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"
import { syncControlledValue } from "./text-control"

/**
 * Enter a password, show or hide it, and use it in a native form.
 * @experimental
 */
const createPasswordInput = /* @__PURE__ */ bindPrimitive(
  passwordInputPrimitive,
  {
    parts: { control: { bind: syncControlledValue, fieldControl: true } },
    setup: withFieldOptions,
  }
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
