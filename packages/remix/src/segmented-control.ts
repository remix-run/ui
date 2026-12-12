import { segmentedControl as segmentedControlPrimitive } from "@ui-sdk/core/segmented-control"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Pick one of a few options from a row of buttons, with an indicator that slides to the choice.
 * @experimental
 */
const createSegmentedControl = /* @__PURE__ */ createPrimitiveFactory(
  segmentedControlPrimitive
)

export { createSegmentedControl }
export { createSegmentedControlController } from "@ui-sdk/core/segmented-control"
export type {
  SegmentedControlApi,
  SegmentedControlChangeOptions,
  SegmentedControlController,
  SegmentedControlDirection,
  SegmentedControlIndicatorProps,
  SegmentedControlIndicatorState,
  SegmentedControlItemProps,
  SegmentedControlItemState,
  SegmentedControlOptions,
  SegmentedControlOrientation,
  SegmentedControlPrimitive,
  SegmentedControlState,
  SegmentedControlValueChangeReason,
} from "@ui-sdk/core/segmented-control"
