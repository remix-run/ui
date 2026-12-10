import {
  menu as menuPrimitive,
  type MenuCheckboxItemProps,
  type MenuItemIndicatorProps,
} from "@ui-sdk/core/menu"
import { menuCheckable } from "@ui-sdk/core/renderer"
import { createMixins, createPartMixin, type SlotMixin } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(menuPrimitive)

export const {
  Context,
  trigger,
  content,
  viewport,
  item,
  group,
  groupLabel,
  separator,
  shortcut,
  Present,
  State,
  useHandle,
} = parts

export const checkboxItem = /* @__PURE__ */ createPartMixin(
  menuPrimitive,
  "checkbox-item" as never,
  Context,
  menuCheckable
) as unknown as SlotMixin<MenuCheckboxItemProps>

export const itemIndicator = /* @__PURE__ */ createPartMixin(
  menuPrimitive,
  "item-indicator" as never,
  Context,
  menuCheckable
) as unknown as SlotMixin<MenuItemIndicatorProps>

export { createMenuController } from "@ui-sdk/core/menu"
export type * from "@ui-sdk/core/menu"
