import { calendar as calendarPrimitive } from "@ui-sdk/core/calendar"
import { bindPrimitive } from "./use-primitive"
import {
  calendarChildren,
  calendarParts,
  type WithGrid,
} from "./calendar-parts"

/**
 * Choose one date, several dates, or a range from a month grid.
 * @experimental
 */
const createCalendar = /* @__PURE__ */ bindPrimitive(
  calendarPrimitive as WithGrid<typeof calendarPrimitive>,
  {
    parts: calendarParts,
    children: calendarChildren,
  }
)

export { createCalendar }
export { createCalendarController } from "@ui-sdk/core/calendar"
export type {
  CalendarAnchorChangeReason,
  CalendarApi,
  CalendarChangeOptions,
  CalendarController,
  CalendarDayProps,
  CalendarDayState,
  CalendarFocusedChangeReason,
  CalendarGridCell,
  CalendarGridProps,
  CalendarGridState,
  CalendarHeadingState,
  CalendarMode,
  CalendarMonthChangeReason,
  CalendarOptions,
  CalendarPrimitive,
  CalendarSelectOption,
  CalendarSelectState,
  CalendarState,
  CalendarStepState,
  CalendarValue,
  CalendarValueChangeReason,
  CalendarWeekdayProps,
  CalendarWeekdayState,
  DateMatcher,
  DateMatchers,
  ISOMonth,
} from "@ui-sdk/core/calendar"
