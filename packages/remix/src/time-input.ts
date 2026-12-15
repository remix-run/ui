import { timeInput as timeInputPrimitive } from "@ui-sdk/core/time-input"
import { segmentParts } from "./calendar-parts"
import { withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Type a time one part at a time, on the clock your user's language uses.
 * @experimental
 */
const createTimeInput = /* @__PURE__ */ bindPrimitive(timeInputPrimitive, {
  parts: { ...segmentParts, root: { fieldControl: true } },
  formInput: "hidden-input",
  setup: withFieldOptions,
})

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
