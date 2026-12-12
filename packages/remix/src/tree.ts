import { tree as treePrimitive } from "@ui-sdk/core/tree"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Browse a hierarchy of files, pages, or choices with expandable branches.
 * @experimental
 */
const createTree = /* @__PURE__ */ createPrimitiveFactory(treePrimitive)

export { createTree }
export {
  createTreeCollection,
  createTreeController,
  toggleTreeChecked,
  treeCheckedStates,
  treeDataNodes,
  treeFromPaths,
  visibleTreeRows,
} from "@ui-sdk/core/tree"
export type {
  ListHighlightDetails,
  TreeActionDetails,
  TreeAnnouncement,
  TreeApi,
  TreeChangeOptions,
  TreeCheckStrategy,
  TreeCheckedChangeReason,
  TreeCheckedState,
  TreeCollection,
  TreeCollectionNode,
  TreeController,
  TreeExpandedChangeReason,
  TreeGroupProps,
  TreeGroupState,
  TreeItemData,
  TreeItemPartProps,
  TreeItemProps,
  TreeItemState,
  TreeOptions,
  TreePrimitive,
  TreeState,
  TreeRow,
  TreeMode,
  TreeValue,
  TreeValueChangeReason,
} from "@ui-sdk/core/tree"
