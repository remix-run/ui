import { toastRegion as toastRegionPrimitive } from "@ui-sdk/core/toast"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(toastRegionPrimitive)

export const { Context, region, list, root, title, description, action, close, Present, State, useHandle } = parts

export { createToaster, toast } from "@ui-sdk/core/toast"
export type * from "@ui-sdk/core/toast"
