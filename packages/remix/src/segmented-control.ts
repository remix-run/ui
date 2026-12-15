import { segmentedControl as segmentedControlPrimitive } from "@ui-sdk/core/segmented-control"
import { withFieldOptions, withToolbarScope } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Pick one of a few options from a row of buttons, with an indicator that slides to the choice.
 * @experimental
 */
const createSegmentedControl = /* @__PURE__ */ bindPrimitive(
  segmentedControlPrimitive,
  {
    parts: { root: { fieldControl: true } },
    formInput: "radio",
    setup(scope, options) {
      const field = withFieldOptions(scope, options)
      const toolbar = withToolbarScope(scope, field.options)
      return {
        options: toolbar.options,
        onSetup(instance) {
          field.onSetup?.(instance)
          toolbar.onSetup?.(instance)
        },
      }
    },
  }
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
