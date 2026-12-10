import { toastRegion as toastRegionPrimitive } from "@ui-sdk/core/toast"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createToastRegion = /* @__PURE__ */ createPrimitiveFactory(toastRegionPrimitive)

export { createToastRegion }
export { createToaster, toast } from "@ui-sdk/core/toast"
export type * from "@ui-sdk/core/toast"
