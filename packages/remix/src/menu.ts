import { menu as menuPrimitive } from "@ui-sdk/core/menu"
import {
  menuArrow,
  menuCheckable,
  menuContextTrigger,
  menuItemIcons,
} from "@ui-sdk/core/renderer"
import { createMenuContext, withMenuContext } from "./context"
import { bindPrimitive } from "./use-primitive"
import { item } from "./list-parts"

type Menu = typeof menuPrimitive & {
  childProps: {
    "group-label": { group?: string }
    "item-indicator": {
      item?: "checkbox-item" | "radio-item"
      itemKey?: string
    }
  }
}

/**
 * Choose actions and settings from a button or a context menu.
 * @experimental
 */
const createMenu = /* @__PURE__ */ bindPrimitive(menuPrimitive as Menu, {
  parts: {
    trigger: { toolbarItem: "button" },
    content: { popup: true },
    viewport: { passthrough: true },
    item: { ...item, idFrom: "value" },
    "radio-group": { idFrom: "name" },
    "radio-item": {
      prepare(props) {
        if (props.group !== undefined) {
          props.id ??= JSON.stringify([props.group, props.value])
        }
      },
    },
    "group-label": {
      prepare(props, parents) {
        const group = parents?.["radio-group"] ?? parents?.group
        if (group) {
          props.group ??= group.name ?? group.id
          props.id ??= group.id
        }
      },
    },
    "item-indicator": {
      prepare(props, parents) {
        const slot = parents?.["radio-item"] ? "radio-item" : "checkbox-item"
        const parent = parents?.[slot]
        if (parent) {
          const key = parent.id ?? String(parent.value)
          props.id ??= JSON.stringify([slot, parent.group, key])
          props.item ??= slot
          props.itemKey ??= key
          props.group ??= parent.group
        }
      },
    },
    "item-icon": {
      prepare(props, parents) {
        const parent =
          parents?.["radio-item"] ?? parents?.["checkbox-item"] ?? parents?.item
        if (parent) {
          props.id ??= parent.id ?? String(parent.value)
        }
      },
    },
  },
  children: {
    group: { label: "group-label" },
    "radio-group": { label: "group-label", radioItem: "radio-item" },
    item: { icon: "item-icon" },
    "checkbox-item": { indicator: "item-indicator", icon: "item-icon" },
    "radio-item": { indicator: "item-indicator", icon: "item-icon" },
  },
  features: [menuArrow, menuCheckable, menuContextTrigger, menuItemIcons],
  context: createMenuContext,
  setup: withMenuContext,
})

export { createMenu }
export { createMenuController } from "@ui-sdk/core/menu"
export type {
  MenuApi,
  MenuArrowState,
  MenuCheckboxItemProps,
  MenuCheckboxItemState,
  MenuActionDetails,
  MenuCheckedChangeDetails,
  MenuCheckedChangeReason,
  MenuContentProps,
  MenuContentState,
  MenuContextTriggerProps,
  MenuContextTriggerState,
  MenuController,
  MenuData,
  MenuDataItem,
  MenuDismissReason,
  MenuFinalFocus,
  MenuItemIconProps,
  MenuItemIconState,
  MenuItemIndicatorProps,
  MenuItemIndicatorState,
  MenuItemProps,
  MenuItemState,
  MenuOpenChangeReason,
  MenuOpenOptions,
  MenuOptions,
  MenuPayloadChangeReason,
  MenuPrimitive,
  MenuRadioGroupProps,
  MenuRadioGroupState,
  MenuRadioItemProps,
  MenuRadioItemState,
  MenuSubTriggerProps,
  MenuTriggerProps,
  MenuTriggerState,
  MenuValueChangeDetails,
  MenuValueChangeReason,
} from "@ui-sdk/core/menu"
