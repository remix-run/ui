import { progress as progressPrimitive } from "@ui-sdk/core/progress"
import { bindPrimitive } from "./use-primitive"

/**
 * Show a task’s progress, or an indeterminate state while its progress is unknown.
 * @experimental
 */
const createProgress = /* @__PURE__ */ bindPrimitive(progressPrimitive)

export { createProgress }
export type {
  GaugeLabelDetails,
  NumberFormat,
  ProgressOptions,
  ProgressPrimitive,
  ProgressState,
  ProgressStatus,
  ProgressValueState,
} from "@ui-sdk/core/progress"
