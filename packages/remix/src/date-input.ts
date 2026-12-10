import { dateInput as dateInputPrimitive } from "@ui-sdk/core/date-input"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createDateInput = /* @__PURE__ */ createPrimitiveFactory(dateInputPrimitive)

export { createDateInput }
export { createDateInputController } from "@ui-sdk/core/date-input"
export type * from "@ui-sdk/core/date-input"
