import { calendar as calendarPrimitive } from "@ui-sdk/core/calendar"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(calendarPrimitive)

export const { Context, root, heading, previous, next, monthSelect, yearSelect, grid, weekdays, weekday, week, day, Present, State, useHandle } = parts

export { createCalendarController } from "@ui-sdk/core/calendar"
export type * from "@ui-sdk/core/calendar"
