import { label as labelPrimitive } from "@ui-sdk/core/label"
import { bindPrimitive } from "./use-primitive"

/**
 * Name any control with a label, and let a press on the label reach it.
 * @experimental
 */
const createLabel = /* @__PURE__ */ bindPrimitive(labelPrimitive)

export { createLabel }
export type { LabelOptions, LabelPrimitive } from "@ui-sdk/core/label"
