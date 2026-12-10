import { tabs as tabsPrimitive } from "@ui-sdk/core/tabs"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(tabsPrimitive)

export const { Context, root, list, tab, panel, Present, State, useHandle } = parts

export { createTabsController } from "@ui-sdk/core/tabs"
export type * from "@ui-sdk/core/tabs"
