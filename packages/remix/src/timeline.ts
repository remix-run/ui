import { timeline as timelinePrimitive } from "@ui-sdk/core/timeline"
import { bindPrimitive } from "./use-primitive"

/**
 * Show dated events in order, like an activity feed, a changelog or an order's progress, with arrow keys between them.
 * @experimental
 */
const createTimeline = /* @__PURE__ */ bindPrimitive(timelinePrimitive, {
  children: {
    item: {
      marker: "marker",
      connector: "connector",
      time: "time",
      title: "title",
      description: "description",
    },
  },
})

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
