import { waterfall as waterfallPrimitive } from "@ui-sdk/core/waterfall"
import { bindPrimitive } from "./use-primitive"

/**
 * Show a trace or a page's requests as bars on a shared time axis, with spans that expand to show what they started.
 * @experimental
 */
const createWaterfall = /* @__PURE__ */ bindPrimitive(waterfallPrimitive, {
  parts: { tick: { idFrom: "time" }, mark: { idFrom: "time" } },
  children: {
    row: {
      header: "row-header",
      indicator: "indicator",
      cell: "cell",
      bar: "bar",
    },
  },
})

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
