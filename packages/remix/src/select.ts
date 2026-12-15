import { select as selectPrimitive } from "@ui-sdk/core/select"
import {
  selectArrow,
  selectClear,
  selectEmpty,
  selectItemIcons,
  selectItemIndicator,
  selectItemText,
  selectSearch,
  selectSelectAll,
  selectStatus,
} from "@ui-sdk/core/renderer"
import {
  createPopupContext,
  withFieldOptions,
  type PopupContextProps,
} from "./context"
import { bindPrimitive } from "./use-primitive"
import type { SelectionFactory } from "./list-types"
import {
  item,
  itemChild,
  formInput,
  selectAll,
  type WithFormInput,
} from "./list-parts"

const selectChildren = {
  group: { label: "group-label", item: "item", selectAll: "select-all" },
  item: {
    indicator: "item-indicator",
    icon: "item-icon",
    text: "item-text",
  },
} as const

/**
 * Choose one value or several from a popup list.
 * @experimental
 */
const createSelect = /* @__PURE__ */ bindPrimitive(
  selectPrimitive as WithFormInput<typeof selectPrimitive>,
  {
    parts: {
      trigger: { fieldControl: true, toolbarItem: "button" },
      content: { popup: true },
      viewport: { passthrough: true },
      item,
      "select-all": selectAll,
      "item-icon": itemChild,
      "item-text": itemChild,
      "item-indicator": itemChild,
      "form-input": formInput,
    },
    children: selectChildren,
    features: [
      selectArrow,
      selectClear,
      selectEmpty,
      selectItemIcons,
      selectItemIndicator,
      selectItemText,
      selectSearch,
      selectSelectAll,
      selectStatus,
    ],
    context: createPopupContext,
    formInput: "multi",
    setup: withFieldOptions,
  }
) as unknown as SelectionFactory<
  WithFormInput<typeof selectPrimitive> & {
    children: typeof selectChildren
    contextProps: PopupContextProps
    hasFormInput: true
  }
>

export { createSelect }
export { createSelectController } from "@ui-sdk/core/select"
export type {
  ListAnnouncement,
  ListData,
  ListFilter,
  ListGroup,
  ListHighlightDetails,
  ListItem,
  ListSeparator,
  MatchSegment,
  SelectApi,
  SelectArrowState,
  SelectChangeOptions,
  SelectClearProps,
  SelectClearState,
  SelectContentProps,
  SelectContentState,
  SelectController,
  SelectDismissReason,
  SelectEmptyState,
  SelectFinalFocus,
  SelectInitialFocus,
  SelectInputState,
  SelectItemIconProps,
  SelectItemIconState,
  SelectItemIndicatorProps,
  SelectItemIndicatorState,
  SelectItemProps,
  SelectItemState,
  SelectItemTextState,
  SelectOpenChangeReason,
  SelectOptions,
  SelectPrimitive,
  SelectQueryChangeReason,
  SelectSelectAllState,
  SelectSharedOptions,
  SelectStatusState,
  SelectTriggerProps,
  SelectTriggerState,
  SelectValue,
  SelectValueChangeReason,
  SelectValueProps,
  SelectValueState,
} from "@ui-sdk/core/select"
