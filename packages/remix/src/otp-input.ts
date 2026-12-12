import { otpInput as otpInputPrimitive } from "@ui-sdk/core/otp-input"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Enter a one-time code with support for pasting, autofill, and native form validation.
 * @experimental
 */
const createOtpInput = /* @__PURE__ */ createPrimitiveFactory(otpInputPrimitive)

export { createOtpInput }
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
