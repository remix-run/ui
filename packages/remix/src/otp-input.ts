import { otpInput as otpInputPrimitive } from "@ui-sdk/core/otp-input"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createOtpInput = /* @__PURE__ */ createPrimitiveFactory(otpInputPrimitive)

export { createOtpInput }
export { createOTPInputController } from "@ui-sdk/core/otp-input"
export type * from "@ui-sdk/core/otp-input"
