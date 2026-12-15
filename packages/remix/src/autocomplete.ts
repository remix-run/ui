import { autocomplete as autocompletePrimitive } from "@ui-sdk/core/autocomplete"
import {
  createPopupContext,
  withFieldOptions,
  type PopupContextProps,
} from "./context"
import { bindPrimitive } from "./use-primitive"
import type { ListFactory } from "./list-types"
import { item, itemChild } from "./list-parts"

const autocompleteChildren = {
  group: { label: "group-label", item: "item" },
  item: { text: "item-text", icon: "item-icon" },
} as const

/**
 * Suggest text while someone types, without limiting what they can enter.
 * @experimental
 */
const createAutocomplete = /* @__PURE__ */ bindPrimitive(
  autocompletePrimitive,
  {
    parts: {
      input: { fieldControl: true, toolbarItem: "input" },
      content: { popup: true },
      viewport: { passthrough: true },
      item,
      "item-icon": itemChild,
      "item-text": itemChild,
    },
    children: autocompleteChildren,
    context: createPopupContext,
    setup: withFieldOptions,
  }
) as unknown as ListFactory<
  typeof autocompletePrimitive & {
    children: typeof autocompleteChildren
    contextProps: PopupContextProps
  }
>

export { createAutocomplete }
export { createAutocompleteController } from "@ui-sdk/core/autocomplete"
export type {
  AutocompleteApi,
  AutocompleteArrowState,
  AutocompleteChangeOptions,
  AutocompleteClearProps,
  AutocompleteClearState,
  AutocompleteContentProps,
  AutocompleteContentState,
  AutocompleteController,
  AutocompleteDismissReason,
  AutocompleteEmptyState,
  AutocompleteInputState,
  AutocompleteItemIconProps,
  AutocompleteItemIconState,
  AutocompleteItemProps,
  AutocompleteItemState,
  AutocompleteItemTextState,
  AutocompleteOpenChangeReason,
  AutocompleteOptions,
  AutocompletePrimitive,
  AutocompleteStatusState,
  AutocompleteSubmitDetails,
  AutocompleteTriggerState,
  AutocompleteValueChangeDetails,
  AutocompleteValueChangeReason,
  ListAnnouncement,
  ListData,
  ListFilter,
  ListGroup,
  ListHighlightDetails,
  ListItem,
  ListSeparator,
  MatchSegment,
  SearchFilter,
} from "@ui-sdk/core/autocomplete"
