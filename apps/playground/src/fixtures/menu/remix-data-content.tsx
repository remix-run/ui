import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div
        class="item"
        mix={menu.mix.trigger({ disabled: handle.props.item.disabled })}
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
            mix={menu.mix.item(item.value, {
              label: item.label,
              disabled: item.disabled,
              shortcut: item.shortcut,
              closeOnSelect: item.closeOnSelect,
              destructive: item.destructive,
            })}
          >
            {item.label}
            {item.shortcut && (
              <span mix={menu.mix.shortcut()}>
                {formatShortcut(item.shortcut, menu.state.apple)}
              </span>
            )}
          </div>
        )
      case "separator":
        return <div key={id} class="separator" mix={menu.mix.separator()} />
      case "group":
        return (
          <div key={id} mix={menu.mix.group({ id })}>
            {item.label && (
              <div class="label" mix={menu.mix.groupLabel({ id, group: id })}>
                {item.label}
              </div>
            )}
            {renderItems(menu, item.items, id)}
          </div>
        )
      case "checkbox":
        return (
          <div
            key={item.value}
            class="item"
            mix={menu.mix.checkboxItem(item.value, {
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
      case "radio-group":
        return (
          <div
            key={item.name}
            mix={menu.mix.radioGroup({
              id: item.name,
              name: item.name,
              value: item.value,
              defaultValue: item.defaultValue,
            })}
          >
            {item.label && (
              <div
                class="label"
                mix={menu.mix.groupLabel({ id: item.name, group: item.name })}
              >
                {item.label}
              </div>
            )}
            {item.items.map((radio) => (
              <div
                key={radio.value}
                class="item"
                mix={menu.mix.radioItem(radio.value, {
                  group: item.name,
                  label: radio.label,
                  disabled: radio.disabled,
                })}
              >
                {radio.label}
              </div>
            ))}
          </div>
        )
      case "submenu":
        return <Submenu key={id} parent={menu} item={item} />
    }
  })
}

function MenuDataContent(handle: Handle<{ menu: Menu; items: MenuData }>) {
  return () => {
    const { menu, items } = handle.props
    if (!menu.content.present) {
      return null
    }
    const content = (
      <div class="popup" mix={menu.mix.content()}>
        {renderItems(menu, items, "menu")}
      </div>
    )
    return menu.viewport.present ? (
      <div mix={menu.mix.viewport()}>{content}</div>
    ) : (
      content
    )
  }
}

export { MenuDataContent }
