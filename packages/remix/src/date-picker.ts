import { datePicker as datePickerPrimitive } from "@ui-sdk/core/date-picker"
import { createPopupContext, withFieldOptions } from "./context"
import { bindPrimitive, type PartConfig } from "./use-primitive"
import {
  calendarChildren,
  calendarParts,
  type WithGrid,
} from "./calendar-parts"

const dateField: PartConfig = {
  prepare(props) {
    props.id ??= props.end ? "end" : "start"
  },
}

const dateInputField: PartConfig = {
  ...dateField,
  fieldControl: (props) => !props.end,
  toolbarItem: "input",
}

/**
 * Type a date or choose one from a calendar, with support for ranges and forms.
 * @experimental
 */
const createDatePicker = /* @__PURE__ */ bindPrimitive(
  datePickerPrimitive as WithGrid<typeof datePickerPrimitive>,
  {
    parts: {
      ...calendarParts,
      content: { popup: true },
      viewport: { passthrough: true },
      input: dateInputField,
      "hidden-input": dateField,
    },
    children: calendarChildren,
    context: createPopupContext,
    formInput: "date-picker",
    setup: withFieldOptions,
  }
)

export { createDatePicker }
export { createDatePickerController } from "@ui-sdk/core/date-picker"
export type {
  CalendarDayState,
  CalendarGridCell,
  CalendarGridState,
  CalendarHeadingState,
  CalendarSelectOption,
  CalendarSelectState,
  CalendarStepState,
  CalendarWeekdayState,
  DateMatcher,
  DateMatchers,
  DatePickerApi,
  DatePickerChangeOptions,
  DatePickerClearState,
  DatePickerContentProps,
  DatePickerContentState,
  DatePickerController,
  DatePickerDismissReason,
  DatePickerHintState,
  DatePickerInputProps,
  DatePickerInputState,
  DatePickerMode,
  DatePickerMonthChangeReason,
  DatePickerOpenChangeReason,
  DatePickerOptions,
  DatePickerPresetProps,
  DatePickerPresetState,
  DatePickerPrimitive,
  DatePickerState,
  DatePickerTriggerState,
  DatePickerValue,
  DatePickerValueChangeReason,
  ISOMonth,
} from "@ui-sdk/core/date-picker"
