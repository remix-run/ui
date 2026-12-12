import { dateInput as dateInputPrimitive } from "@ui-sdk/core/date-input"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Type a date one part at a time, in the order your user's language writes it.
 * @experimental
 */
const createDateInput =
  /* @__PURE__ */ createPrimitiveFactory(dateInputPrimitive)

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
