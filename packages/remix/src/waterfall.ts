import { waterfall as waterfallPrimitive } from "@ui-sdk/core/waterfall"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(waterfallPrimitive)

export const { Context, root, headerRow, columnHeader, axis, tick, mark, row, rowHeader, indicator, cell, bar, Present, State, useHandle } = parts

export { createWaterfallController, visibleWaterfallRows } from "@ui-sdk/core/waterfall"
export type * from "@ui-sdk/core/waterfall"
