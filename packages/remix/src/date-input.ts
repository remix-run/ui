import { dateInput as dateInputPrimitive } from "@ui-sdk/core/date-input"
import { segmentParts } from "./calendar-parts"
import { withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Type a date one part at a time, in the order your user's language writes it.
 * @experimental
 */
const createDateInput = /* @__PURE__ */ bindPrimitive(dateInputPrimitive, {
  parts: { ...segmentParts, root: { fieldControl: true } },
  formInput: "hidden-input",
  setup: withFieldOptions,
})

export { createDateInput }
export { createDateInputController } from "@ui-sdk/core/date-input"
export type {
  DateInputApi,
  DateInputChangeOptions,
  DateInputController,
  DateInputGranularity,
  DateInputOptions,
  DateInputPrimitive,
  DateInputSegmentData,
  DateInputSegmentProps,
  DateInputSegmentState,
  DateInputSegmentType,
  DateInputState,
  DateInputValueChangeReason,
  DateMatcher,
  DateMatchers,
  HourCycle,
} from "@ui-sdk/core/date-input"
