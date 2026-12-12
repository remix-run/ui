import { combobox as comboboxPrimitive } from "@ui-sdk/core/combobox"
import {
  comboboxArrow,
  comboboxChips,
  comboboxClear,
  comboboxCreate,
  comboboxEmpty,
  comboboxItemIcons,
  comboboxItemIndicator,
  comboboxItemText,
  comboboxSelectAll,
  comboboxStatus,
  comboboxTrigger,
  comboboxValue,
} from "@ui-sdk/core/renderer"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Search a list of options and choose one or several values.
 * @experimental
 */
const createCombobox = /* @__PURE__ */ createPrimitiveFactory(
  comboboxPrimitive,
  {
    features: [
      comboboxArrow,
      comboboxChips,
      comboboxClear,
      comboboxCreate,
      comboboxEmpty,
      comboboxItemIcons,
      comboboxItemIndicator,
      comboboxItemText,
      comboboxSelectAll,
      comboboxStatus,
      comboboxTrigger,
      comboboxValue,
    ],
  }
)

export { createCombobox }
export { createComboboxController } from "@ui-sdk/core/combobox"
export type {
  ComboboxApi,
  ComboboxArrowState,
  ComboboxChangeOptions,
  ComboboxChipProps,
  ComboboxChipState,
  ComboboxChipsOverflowState,
  ComboboxClearProps,
  ComboboxClearState,
  ComboboxContentProps,
  ComboboxContentState,
  ComboboxController,
  ComboboxCreateProps,
  ComboboxCreateState,
  ComboboxDismissReason,
  ComboboxEmptyState,
  ComboboxInputState,
  ComboboxItemIconProps,
  ComboboxItemIconState,
  ComboboxItemIndicatorProps,
  ComboboxItemIndicatorState,
  ComboboxItemProps,
  ComboboxItemState,
  ComboboxItemTextState,
  ComboboxOpenChangeReason,
  ComboboxOptions,
  ComboboxPrimitive,
  ComboboxQueryChangeReason,
  ComboboxSelectAllState,
  ComboboxSharedOptions,
  ComboboxStatusState,
  ComboboxTriggerState,
  ComboboxValue,
  ComboboxValueChangeReason,
  ComboboxValueProps,
  ComboboxValueState,
  ListAnnouncement,
  ListData,
  ListFilter,
  ListGroup,
  ListHighlightDetails,
  ListItem,
  ListSeparator,
  MatchSegment,
} from "@ui-sdk/core/combobox"
