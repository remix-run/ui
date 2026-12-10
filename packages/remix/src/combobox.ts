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
import { createPrimitiveFactory } from "./use-primitive.tsx"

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
export type * from "@ui-sdk/core/combobox"
