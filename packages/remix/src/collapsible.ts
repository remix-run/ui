import { collapsible as collapsiblePrimitive } from "@ui-sdk/core/collapsible"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(collapsiblePrimitive)

export const { Context, root, trigger, panel, Present, State, useHandle } = parts

export { createCollapsibleController } from "@ui-sdk/core/collapsible"
export type * from "@ui-sdk/core/collapsible"
