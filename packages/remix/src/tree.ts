import { tree as treePrimitive } from "@ui-sdk/core/tree"
import { bindPrimitive } from "./use-primitive"

/**
 * Browse a hierarchy of files, pages, or choices with expandable branches.
 * @experimental
 */
const createTree = /* @__PURE__ */ bindPrimitive(treePrimitive, {
  children: {
    item: {
      item: "item",
      label: "label",
      indicator: "indicator",
      checkbox: "checkbox",
      group: "group",
    },
  },
})

export { createTree }
export {
  createTreeCollection,
  createTreeController,
  toggleTreeChecked,
  treeCheckedStates,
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
