import { timeline as timelinePrimitive } from "@ui-sdk/core/timeline"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Show dated events in order, like an activity feed, a changelog or an order's progress, with arrow keys between them.
 * @experimental
 */
const createTimeline = /* @__PURE__ */ createPrimitiveFactory(timelinePrimitive)

export { createTimeline }
export { createTimelineController } from "@ui-sdk/core/timeline"
export type {
  TimelineApi,
  TimelineConnectorState,
  TimelineController,
  TimelineDescriptionState,
  TimelineItemProps,
  TimelineItemState,
  TimelineMarkerState,
  TimelineOptions,
  TimelineOrientation,
  TimelinePrimitive,
  TimelineState,
  TimelineStatus,
  TimelineTimeState,
  TimelineTitleState,
} from "@ui-sdk/core/timeline"
