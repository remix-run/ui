import {
  menu as menuPrimitive,
  type MenuCheckboxItemProps,
  type MenuItemIndicatorProps,
} from "@ui-sdk/core/menu"
import { menuCheckable } from "@ui-sdk/core/renderer"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createMenu = /* @__PURE__ */ createPrimitiveFactory<
  typeof menuPrimitive,
  {
    "checkbox-item": MenuCheckboxItemProps
    "item-indicator": MenuItemIndicatorProps
  }
>(menuPrimitive, {
  features: {
    "checkbox-item": menuCheckable,
    "item-indicator": menuCheckable,
  },
})

export { createMenu }
export { createMenuController } from "@ui-sdk/core/menu"
export type * from "@ui-sdk/core/menu"
