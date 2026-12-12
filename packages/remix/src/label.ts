import { label as labelPrimitive } from "@ui-sdk/core/label"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive"

/**
 * Name any control with a label, and let a press on the label reach it.
 * @experimental
 */
const createLabel = /* @__PURE__ */ createPrimitiveFactory(labelPrimitive)
/**
 * Connect a label to a control with a single mixin.
 * @experimental
 */
const label = /* @__PURE__ */ createRootMixin(labelPrimitive)

export { createLabel, label }
export type { LabelOptions, LabelPrimitive } from "@ui-sdk/core/label"
