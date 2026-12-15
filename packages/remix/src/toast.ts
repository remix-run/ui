import type { OptionsOf } from "@ui-sdk/core"
import {
  toastRegion as toastRegionPrimitive,
  type ToastItem,
  type Toaster,
} from "@ui-sdk/core/toast"
import { toastProgress } from "@ui-sdk/core/renderer"
import type { LifecycleScope, PrimitiveBehavior } from "./primitive-types"
import { bindPrimitive } from "./use-primitive"

const children = {
  root: {
    title: "title",
    description: "description",
    action: "action",
    close: "close",
    progress: "progress",
  },
} as const

type Options = Omit<OptionsOf<typeof toastRegionPrimitive>, "toaster">
/**
 * Behavior instance managing a toast queue, part mixins, and live notification snapshots.
 * @experimental
 */
type ToastRegion<Content = string> = PrimitiveBehavior<
  typeof toastRegionPrimitive & {
    children: typeof children
    states: {
      "": { items: readonly ToastItem<Content>[]; toaster: Toaster<Content> }
      region: { toasts: readonly ToastItem<Content>[] }
    }
  },
  never,
  never,
  never,
  Options & { toaster?: Toaster<Content> }
>

/**
 * Show notifications with actions, timed dismissal, and screen reader announcements.
 * @experimental
 */
const createToastRegion = /* @__PURE__ */ bindPrimitive(toastRegionPrimitive, {
  children,
  features: [toastProgress],
}) as {
  <Content>(
    scope: LifecycleScope,
    options: Options & { toaster: Toaster<Content> }
  ): ToastRegion<Content>
  (
    scope: LifecycleScope,
    options?: Options & { toaster?: Toaster }
  ): ToastRegion<string>
}

export { createToastRegion, type ToastRegion }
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
