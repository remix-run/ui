import { waterfall as waterfallPrimitive } from "@ui-sdk/core/waterfall"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Show a trace or a page's requests as bars on a shared time axis, with spans that expand to show what they started.
 * @experimental
 */
const createWaterfall =
  /* @__PURE__ */ createPrimitiveFactory(waterfallPrimitive)

export { createWaterfall }
export {
  createWaterfallController,
  visibleWaterfallRows,
} from "@ui-sdk/core/waterfall"
export type {
  ListHighlightDetails,
  NumberFormat,
  WaterfallApi,
  WaterfallAxisProps,
  WaterfallAxisState,
  WaterfallBarLabelDetails,
  WaterfallChangeOptions,
  WaterfallController,
  WaterfallData,
  WaterfallDataItem,
  WaterfallDataRow,
  WaterfallExpandedChangeReason,
  WaterfallOptions,
  WaterfallPrimitive,
  WaterfallRowPartProps,
  WaterfallRowProps,
  WaterfallRowState,
  WaterfallState,
  WaterfallTickData,
  WaterfallTimeProps,
  WaterfallTimeState,
  WaterfallValueChangeReason,
} from "@ui-sdk/core/waterfall"
