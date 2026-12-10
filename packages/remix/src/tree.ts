import { tree as treePrimitive } from "@ui-sdk/core/tree"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createTree = /* @__PURE__ */ createPrimitiveFactory(treePrimitive)

export { createTree }
export { createTreeCollection, createTreeController, toggleTreeChecked, treeCheckedStates, treeDataNodes, treeFromPaths, visibleTreeRows } from "@ui-sdk/core/tree"
export type * from "@ui-sdk/core/tree"
