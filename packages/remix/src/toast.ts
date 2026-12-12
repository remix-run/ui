import { toastRegion as toastRegionPrimitive } from "@ui-sdk/core/toast"
import { toastProgress } from "@ui-sdk/core/renderer"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Show notifications with actions, timed dismissal, and screen reader announcements.
 * @experimental
 */
const createToastRegion = /* @__PURE__ */ createPrimitiveFactory(
  toastRegionPrimitive,
  {
    features: [toastProgress],
  }
)

export { createToastRegion }
export { createToaster, toast } from "@ui-sdk/core/toast"
export type {
  Toast,
  ToastAction,
  ToastActionDetails,
  ToastActionProps,
  ToastButtonState,
  ToastCancel,
  ToastCloseProps,
  ToastDismissDetails,
  ToastDismissReason,
  Toaster,
  ToastItem,
  ToastOptions,
  ToastPauseReason,
  ToastProgressState,
  ToastRegionOptions,
  ToastRegionPrimitive,
  ToastRegionState,
  ToastState,
  ToastType,
} from "@ui-sdk/core/toast"
