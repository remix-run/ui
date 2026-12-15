import type { Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { createMenubar } from "@ui-sdk/remix/menubar"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const menus = [
  {
    label: "File",
    items: [
      {
        label: "New File",
      },
      {
        label: "Share",
        items: ["Email link", "Messages"],
      },
    ],
  },
  {
    label: "Edit",
    items: [
      {
        label: "Undo",
      },
      {
        label: "Find",
        items: ["Find…", "Find Next"],
      },
    ],
  },
]

function Submenu(handle: Handle<{ label: string; items: string[] }>) {
  const menu = createMenu(handle)
  return () => (
    <>
      <div mix={menu.trigger()}>
        {handle.props.label}
        <Icon icon={ChevronRight} />
      </div>
      <div mix={menu.content()}>
        {handle.props.items.map((item) => (
          <div key={item} mix={menu.item(item)}>
            {item}
          </div>
        ))}
      </div>
    </>
  )
}

function BarMenu(
  handle: Handle<{
    label: string
    items: (typeof menus)[number]["items"]
  }>
) {
  const menu = createMenu(handle)
  return () => (
    <>
      <button mix={menu.trigger()}>{handle.props.label}</button>
      <div mix={menu.content()}>
        <menu.Context>
          {handle.props.items.map(({ label, items }) =>
            items ? (
              <Submenu key={label} label={label} items={items} />
            ) : (
              <div key={label} mix={menu.item(label)}>
                {label}
              </div>
            )
          )}
        </menu.Context>
      </div>
    </>
  )
}

function Example(handle: Handle) {
  const bar = createMenubar(handle)
  return () => (
    <div mix={bar}>
      <bar.Context>
        {menus.map(({ label, items }) => (
          <BarMenu key={label} label={label} items={items} />
        ))}
      </bar.Context>
    </div>
  )
}

export { Example }
