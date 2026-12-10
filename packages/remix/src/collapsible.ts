import { collapsible as collapsiblePrimitive } from "@ui-sdk/core/collapsible"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createCollapsible = /* @__PURE__ */ createPrimitiveFactory(collapsiblePrimitive)

export { createCollapsible }
export { createCollapsibleController } from "@ui-sdk/core/collapsible"
export type * from "@ui-sdk/core/collapsible"
