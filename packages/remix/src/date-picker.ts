import { datePicker as datePickerPrimitive } from "@ui-sdk/core/date-picker"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createDatePicker = /* @__PURE__ */ createPrimitiveFactory(datePickerPrimitive)

export { createDatePicker }
export { createDatePickerController } from "@ui-sdk/core/date-picker"
export type * from "@ui-sdk/core/date-picker"
