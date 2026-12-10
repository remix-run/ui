import { timeInput as timeInputPrimitive } from "@ui-sdk/core/time-input"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createTimeInput = /* @__PURE__ */ createPrimitiveFactory(timeInputPrimitive)

export { createTimeInput }
export { createTimeInputController } from "@ui-sdk/core/time-input"
export type * from "@ui-sdk/core/time-input"
