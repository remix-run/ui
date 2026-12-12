import { hoverCard as hoverCardPrimitive } from "@ui-sdk/core/hover-card"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Preview a link on hover or keyboard focus while keeping its normal navigation.
 * @experimental
 */
const createHoverCard =
  /* @__PURE__ */ createPrimitiveFactory(hoverCardPrimitive)

export { createHoverCard }
export {
  createHoverCardController,
  hoverCardPreset,
} from "@ui-sdk/core/hover-card"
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
