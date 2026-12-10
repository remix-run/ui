import { timeline as timelinePrimitive } from "@ui-sdk/core/timeline"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createTimeline = /* @__PURE__ */ createPrimitiveFactory(timelinePrimitive)

export { createTimeline }
export { createTimelineController } from "@ui-sdk/core/timeline"
export type * from "@ui-sdk/core/timeline"
