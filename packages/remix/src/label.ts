import { label as labelPrimitive } from "@ui-sdk/core/label"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive.tsx"

const createLabel = /* @__PURE__ */ createPrimitiveFactory(labelPrimitive)
const label = /* @__PURE__ */ createRootMixin(labelPrimitive)

export { createLabel, label }
export type * from "@ui-sdk/core/label"
