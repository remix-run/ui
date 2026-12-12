import { timeInput as timeInputPrimitive } from "@ui-sdk/core/time-input"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Type a time one part at a time, on the clock your user's language uses.
 * @experimental
 */
const createTimeInput =
  /* @__PURE__ */ createPrimitiveFactory(timeInputPrimitive)

export { createTimeInput }
export { createTimeInputController } from "@ui-sdk/core/time-input"
export type {
  HourCycle,
  TimeInputApi,
  TimeInputChangeOptions,
  TimeInputController,
  TimeInputGranularity,
  TimeInputOptions,
  TimeInputPrimitive,
  TimeInputSegmentData,
  TimeInputSegmentProps,
  TimeInputSegmentState,
  TimeInputSegmentType,
  TimeInputState,
  TimeInputValueChangeReason,
} from "@ui-sdk/core/time-input"
