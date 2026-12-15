import { otpInput as otpInputPrimitive } from "@ui-sdk/core/otp-input"
import { withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Enter a one-time code with support for pasting, autofill, and native form validation.
 * @experimental
 */
const createOTPInput = /* @__PURE__ */ bindPrimitive(otpInputPrimitive, {
  parts: { control: { fieldControl: true }, slot: { idFrom: "index" } },
  setup: withFieldOptions,
})

export { createOTPInput }
export { createOTPInputController } from "@ui-sdk/core/otp-input"
export type {
  OTPInputApi,
  OTPInputChangeOptions,
  OTPInputController,
  OTPInputOptions,
  OTPInputPattern,
  OTPInputSlotData,
  OTPInputSlotProps,
  OTPInputSlotState,
  OTPInputState,
  OTPInputValueChangeReason,
  OtpInputPrimitive,
} from "@ui-sdk/core/otp-input"
