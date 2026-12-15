import type { Handle } from "remix/component"
import {
  createMenu,
  type MenuData,
  type MenuDataItem,
} from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"

type Menu = ReturnType<typeof createMenu>
type SubmenuItem = Extract<MenuDataItem, { type: "submenu" }>

function Submenu(handle: Handle<{ parent: Menu; item: SubmenuItem }>) {
  const menu = createMenu(handle, {
    parent: handle.props.parent.api,
  })
  return () => (
    <>
      <div
        class="item"
        mix={menu.trigger({ disabled: handle.props.item.disabled })}
      >
        {handle.props.item.label}
      </div>
      <MenuDataContent menu={menu} items={handle.props.item.items} />
    </>
  )
}

function renderItems(menu: Menu, items: MenuData, path: string) {
  return items.map((entry, index) => {
    const item =
      typeof entry === "string" ? { value: entry, label: entry } : entry
    const id = `${path}-${index}`
    switch (item.type) {
      case undefined:
      case "item":
        return (
          <div
            key={item.value}
            class="item"
            mix={menu.item(item.value, {
              label: item.label,
              disabled: item.disabled,
              shortcut: item.shortcut,
              closeOnSelect: item.closeOnSelect,
              destructive: item.destructive,
            })}
          >
            {item.label}
            {item.shortcut && (
              <span mix={menu.shortcut()}>
                {formatShortcut(item.shortcut, menu.state.apple)}
              </span>
            )}
          </div>
        )
      case "separator":
        return <div key={id} class="separator" mix={menu.separator()} />
      case "group": {
        const group = menu.group({ id })
        return (
          <div key={id} mix={group}>
            {item.label && (
              <div class="label" mix={group.label()}>
                {item.label}
              </div>
            )}
            {renderItems(menu, item.items, id)}
          </div>
        )
      }
      case "checkbox":
        return (
          <div
            key={item.value}
            class="item"
            mix={menu.checkboxItem(item.value, {
              label: item.label,
              disabled: item.disabled,
              checked: item.checked,
              defaultChecked: item.defaultChecked,
              closeOnSelect: item.closeOnSelect,
            })}
          >
            {item.label}
          </div>
        )
      case "radio-group": {
        const group = menu.radioGroup({
          name: item.name,
          value: item.value,
          defaultValue: item.defaultValue,
        })
        return (
          <div key={item.name} mix={group}>
            {item.label && (
              <div class="label" mix={group.label()}>
                {item.label}
              </div>
            )}
            {item.items.map((radio) => (
              <div
                key={radio.value}
                class="item"
                mix={group.radioItem({
                  value: radio.value,
                  label: radio.label,
                  disabled: radio.disabled,
                })}
              >
                {radio.label}
              </div>
            ))}
          </div>
        )
      }
      case "submenu":
        return <Submenu key={id} parent={menu} item={item} />
    }
  })
}

function MenuDataContent(handle: Handle<{ menu: Menu; items: MenuData }>) {
  return () => {
    const { menu, items } = handle.props
    const popup = menu.content()
    if (!popup.present) {
      return null
    }
    const content = (
      <div class="popup" mix={popup}>
        {renderItems(menu, items, "menu")}
      </div>
    )
    const menuViewport = menu.viewport()
    return menuViewport.present ? (
      <div mix={menuViewport}>{content}</div>
    ) : (
      content
    )
  }
}

export { MenuDataContent }
