import { waterfall as waterfallPrimitive } from "@ui-sdk/core/waterfall"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createWaterfall = /* @__PURE__ */ createPrimitiveFactory(waterfallPrimitive)

export { createWaterfall }
export { createWaterfallController, visibleWaterfallRows } from "@ui-sdk/core/waterfall"
export type * from "@ui-sdk/core/waterfall"
