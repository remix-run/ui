import type { Handle } from "@remix-run/component"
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

function Example(handle: Handle) {
  const bar = createMenubar(handle)
  const options = { menubar: () => bar.api, onPresent: () => handle.update() }
  const entries = menus.map(({ label, items }) => {
    const menu = createMenu(handle, options)
    return {
      label,
      menu,
      items: items.map((item) => ({
        ...item,
        child:
          item.items &&
          createMenu(handle, {
            parent: menu.api,
            onPresent: options.onPresent,
          }),
      })),
    }
  })

  return () => (
    <div mix={bar.mix.root()}>
      {entries.map(({ label, items, menu }) => (
        <div key={label}>
          <button mix={menu.mix.trigger()}>{label}</button>
          {menu.content.present && (
            <div mix={menu.mix.content()}>
              {items.map(({ label, items, child }) => {
                if (!child || !items) {
                  return (
                    <div key={label} mix={menu.mix.item(label)}>
                      {label}
                    </div>
                  )
                }
                return (
                  <div key={label}>
                    <div mix={child.mix.trigger()}>
                      {label}
                      <Icon icon={ChevronRight} />
                    </div>
                    {child.content.present && (
                      <div mix={child.mix.content()}>
                        {items.map((item) => (
                          <div key={item} mix={child.mix.item(item)}>
                            {item}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export { Example }
