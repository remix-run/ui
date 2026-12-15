import { hoverCard as hoverCardPrimitive } from "@ui-sdk/core/hover-card"
import { createPopupContext } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Preview a link on hover or keyboard focus while keeping its normal navigation.
 * @experimental
 */
const createHoverCard = /* @__PURE__ */ bindPrimitive(hoverCardPrimitive, {
  parts: { content: { popup: true } },
  context: createPopupContext,
})

export { createHoverCard }
export { createHoverCardController } from "@ui-sdk/core/hover-card"
export type {
  HoverCardApi,
  HoverCardArrowState,
  HoverCardContentProps,
  HoverCardContentState,
  HoverCardController,
  HoverCardOpenChangeReason,
  HoverCardOptions,
  HoverCardPayloadChangeReason,
  HoverCardPrimitive,
  HoverCardTriggerProps,
  HoverCardTriggerState,
} from "@ui-sdk/core/hover-card"
