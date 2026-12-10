import { tree as treePrimitive } from "@ui-sdk/core/tree"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(treePrimitive)

export const { Context, root, item, label, indicator, checkbox, group, Present, State, useHandle } = parts

export { createTreeCollection, createTreeController, toggleTreeChecked, treeCheckedStates, treeDataNodes, treeFromPaths, visibleTreeRows } from "@ui-sdk/core/tree"
export type * from "@ui-sdk/core/tree"
