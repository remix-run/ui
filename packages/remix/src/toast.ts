import { toastRegion as toastRegionPrimitive } from "@ui-sdk/core/toast"
import { toastProgress } from "@ui-sdk/core/renderer"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createToastRegion = /* @__PURE__ */ createPrimitiveFactory(
  toastRegionPrimitive,
  {
    features: [toastProgress],
  }
)

export { createToastRegion }
export { createToaster, toast } from "@ui-sdk/core/toast"
export type * from "@ui-sdk/core/toast"
