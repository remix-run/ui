import { segmentedControl as segmentedControlPrimitive } from "@ui-sdk/core/segmented-control"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(segmentedControlPrimitive)

export const { Context, root, item, input, indicator, Present, State, useHandle } = parts

export { createSegmentedControlController } from "@ui-sdk/core/segmented-control"
export type * from "@ui-sdk/core/segmented-control"
