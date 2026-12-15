import { tooltip as tooltipPrimitive } from "@ui-sdk/core/tooltip"
import { tooltipArrow, tooltipShortcut } from "@ui-sdk/core/renderer"
import { createPopupContext } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Name a control or add a short hint on hover and keyboard focus.
 * @experimental
 */
const createTooltip = /* @__PURE__ */ bindPrimitive(tooltipPrimitive, {
  parts: { content: { popup: true } },
  context: createPopupContext,
  features: [tooltipArrow, tooltipShortcut],
})

export { createTooltip }
export { createTooltipController } from "@ui-sdk/core/tooltip"
export type {
  TooltipApi,
  TooltipArrowState,
  TooltipContentProps,
  TooltipContentState,
  TooltipController,
  TooltipOpenChangeReason,
  TooltipOptions,
  TooltipPayloadChangeReason,
  TooltipPrimitive,
  TooltipShortcutProps,
  TooltipShortcutState,
  TooltipTriggerProps,
  TooltipTriggerState,
} from "@ui-sdk/core/tooltip"
