import { popover as popoverPrimitive } from "@ui-sdk/core/popover"
import { createPopupContext } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Edit or explore something beside its trigger.
 * @experimental
 */
const createPopover = /* @__PURE__ */ bindPrimitive(popoverPrimitive, {
  parts: {
    trigger: { toolbarItem: "button" },
    content: { popup: true },
    viewport: { passthrough: true },
  },
  context: createPopupContext,
})

export { createPopover }
export { createPopoverController } from "@ui-sdk/core/popover"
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
