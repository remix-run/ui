import type { Handle } from "@remix-run/component"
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

function Example(handle: Handle) {
  const bar = createMenubar(handle, { orientation: "vertical" })
  const entries = menus.map(({ label, items }) => ({
    label,
    items,
    menu: createMenu(handle, {
      menubar: () => bar.api,
      onPresent: () => handle.update(),
    }),
  }))

  return () => (
    <div mix={bar.mix.root()}>
      {entries.map(({ label, items, menu }) => (
        <div key={label}>
          <button mix={menu.mix.trigger()}>{label}</button>
          {menu.content.present && (
            <div mix={menu.mix.content()}>
              {items.map(({ label }) => (
                <div key={label} mix={menu.mix.item(label)}>
                  {label}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export { Example }
