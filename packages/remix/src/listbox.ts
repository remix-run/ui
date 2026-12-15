import { listbox as listboxPrimitive } from "@ui-sdk/core/listbox"
import { withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"
import type { SelectionFactory } from "./list-types"
import { item, itemChild, formInput, type WithFormInput } from "./list-parts"

const listboxChildren = {
  group: { label: "group-label", item: "item" },
  item: { indicator: "item-indicator", icon: "item-icon" },
} as const

/**
 * Choose one or several options from an always-visible list.
 * @experimental
 */
const createListbox = /* @__PURE__ */ bindPrimitive(
  listboxPrimitive as WithFormInput<typeof listboxPrimitive>,
  {
    parts: {
      root: { fieldControl: true },
      item,
      "item-icon": itemChild,
      "item-indicator": itemChild,
      "form-input": formInput,
    },
    children: listboxChildren,
    formInput: "multi",
    setup: withFieldOptions,
  }
) as unknown as SelectionFactory<
  WithFormInput<typeof listboxPrimitive> & {
    children: typeof listboxChildren
    hasFormInput: true
  }
>

export { createListbox }
export { createListboxController } from "@ui-sdk/core/listbox"
export type {
  ListData,
  ListGroup,
  ListHighlightDetails,
  ListItem,
  ListSeparator,
  ListboxApi,
  ListboxChangeOptions,
  ListboxController,
  ListboxItemIconProps,
  ListboxItemIconState,
  ListboxItemIndicatorProps,
  ListboxItemIndicatorState,
  ListboxItemProps,
  ListboxItemState,
  ListboxOptions,
  ListboxPrimitive,
  ListboxSharedOptions,
  ListboxState,
  ListboxValue,
  ListboxValueChangeReason,
} from "@ui-sdk/core/listbox"
