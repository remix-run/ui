import { datePicker as datePickerPrimitive } from "@ui-sdk/core/date-picker"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(datePickerPrimitive)

export const { Context, root, input, hiddenInput, trigger, content, viewport, hint, clear, preset, heading, previous, next, monthSelect, yearSelect, grid, weekdays, weekday, week, day, Present, State, useHandle } = parts

export { createDatePickerController } from "@ui-sdk/core/date-picker"
export type * from "@ui-sdk/core/date-picker"
