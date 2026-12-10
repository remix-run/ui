import { timeline as timelinePrimitive } from "@ui-sdk/core/timeline"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(timelinePrimitive)

export const { Context, root, item, marker, connector, time, title, description, Present, State, useHandle } = parts

export { createTimelineController } from "@ui-sdk/core/timeline"
export type * from "@ui-sdk/core/timeline"
