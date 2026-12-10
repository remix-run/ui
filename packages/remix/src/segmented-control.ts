import { segmentedControl as segmentedControlPrimitive } from "@ui-sdk/core/segmented-control"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createSegmentedControl = /* @__PURE__ */ createPrimitiveFactory(segmentedControlPrimitive)

export { createSegmentedControl }
export { createSegmentedControlController } from "@ui-sdk/core/segmented-control"
export type * from "@ui-sdk/core/segmented-control"
