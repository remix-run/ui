import { otpInput as otpInputPrimitive } from "@ui-sdk/core/otp-input"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(otpInputPrimitive)

export const { Context, root, control, group, slot, separator, Present, State, useHandle } = parts

export { createOTPInputController } from "@ui-sdk/core/otp-input"
export type * from "@ui-sdk/core/otp-input"
