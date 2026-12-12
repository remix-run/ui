import { popover as popoverPrimitive } from "@ui-sdk/core/popover"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Edit or explore something beside its trigger.
 * @experimental
 */
const createPopover = /* @__PURE__ */ createPrimitiveFactory(popoverPrimitive)

export { createPopover }
export { createPopoverController, popoverPreset } from "@ui-sdk/core/popover"
export type {
  PopoverApi,
  PopoverArrowState,
  PopoverContentProps,
  PopoverContentState,
  PopoverController,
  PopoverDismissReason,
  PopoverFinalFocus,
  PopoverInitialFocus,
  PopoverOpenChangeReason,
  PopoverOptions,
  PopoverPayloadChangeReason,
  PopoverPrimitive,
  PopoverShortcutProps,
  PopoverShortcutState,
  PopoverTriggerProps,
  PopoverTriggerState,
} from "@ui-sdk/core/popover"
