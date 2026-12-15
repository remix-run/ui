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
import {
  createPopupContext,
  withFieldOptions,
  type PopupContextProps,
} from "./context"
import { bindPrimitive } from "./use-primitive"
import type { SelectionFactory } from "./list-types"
import type { Internal } from "./primitive-types"
import {
  item,
  itemChild,
  formInput,
  selectAll,
  type WithFormInput,
} from "./list-parts"

const comboboxChildren = {
  group: { label: "group-label", item: "item", selectAll: "select-all" },
  item: {
    indicator: "item-indicator",
    icon: "item-icon",
    text: "item-text",
  },
  chip: { remove: "chip-remove" },
} as const

/**
 * Search a list of options and choose one or several values.
 * @experimental
 */
const createCombobox = /* @__PURE__ */ bindPrimitive(
  comboboxPrimitive as WithFormInput<typeof comboboxPrimitive>,
  {
    parts: {
      input: { fieldControl: true, toolbarItem: "input" },
      content: { popup: true },
      viewport: { passthrough: true },
      item,
      "select-all": selectAll,
      "item-icon": itemChild,
      "item-text": itemChild,
      "item-indicator": itemChild,
      "form-input": formInput,
      chip: {
        prepare(props, _, instance) {
          if (props.id === undefined && props.value !== undefined) {
            props.id = (instance.api as Internal).internal!.keyOf!(props.value)
          }
        },
      },
      "chip-remove": {
        prepare(props, parents, instance) {
          if (parents?.chip) {
            props.id ??= parents.chip.id ?? String(parents.chip.value)
          } else if (props.id === undefined && props.value !== undefined) {
            props.id = (instance.api as Internal).internal!.keyOf!(props.value)
          }
        },
      },
    },
    children: comboboxChildren,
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
    context: createPopupContext,
    formInput: "multi",
    setup: withFieldOptions,
  }
) as unknown as SelectionFactory<
  WithFormInput<typeof comboboxPrimitive> & {
    children: typeof comboboxChildren
    contextProps: PopupContextProps
    hasFormInput: true
  }
>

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
