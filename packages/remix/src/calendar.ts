import { calendar as calendarPrimitive } from "@ui-sdk/core/calendar"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createCalendar = /* @__PURE__ */ createPrimitiveFactory(calendarPrimitive)

export { createCalendar }
export { createCalendarController } from "@ui-sdk/core/calendar"
export type * from "@ui-sdk/core/calendar"
