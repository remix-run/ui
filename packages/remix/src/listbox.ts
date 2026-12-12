import { listbox as listboxPrimitive } from "@ui-sdk/core/listbox"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Choose one or several options from an always-visible list.
 * @experimental
 */
const createListbox = /* @__PURE__ */ createPrimitiveFactory(listboxPrimitive)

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
