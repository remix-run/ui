import type { Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { createMenubar } from "@ui-sdk/remix/menubar"

const menus = [
  {
    label: "Inbox",
    items: [
      {
        label: "Open Inbox",
      },
      {
        label: "Mark all as read",
      },
    ],
  },
  {
    label: "Drafts",
    items: [
      {
        label: "Open Drafts",
      },
      {
        label: "Mark all as read",
      },
    ],
  },
  {
    label: "Archive",
    items: [
      {
        label: "Open Archive",
      },
      {
        label: "Mark all as read",
      },
    ],
  },
]

function BarMenu(
  handle: Handle<{
    label: string
    items: { label: string }[]
  }>
) {
  const menu = createMenu(handle)
  return () => (
    <>
      <button mix={menu.trigger()}>{handle.props.label}</button>
      <div mix={menu.content()}>
        {handle.props.items.map(({ label }) => (
          <div key={label} mix={menu.item(label)}>
            {label}
          </div>
        ))}
      </div>
    </>
  )
}

function Example(handle: Handle) {
  const bar = createMenubar(handle, { orientation: "vertical" })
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
