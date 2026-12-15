import type { Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { getLog } from "../../../shared/remix/log"

const groups = [
  {
    id: "project",
    label: "Project",
    items: [
      ["overview", "Overview"],
      ["members", "Members"],
      ["settings", "Settings"],
    ],
  },
  {
    id: "help",
    label: "Help",
    items: [
      ["docs", "Documentation"],
      ["feedback", "Send feedback"],
    ],
  },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const menu = createMenu(handle, {
    onAction: (value) => log(`Chose ${value}`),
  })

  return () => (
    <>
      <button mix={menu.trigger()}>Open Menu</button>
      <div mix={menu.content()}>
        {groups.flatMap(({ id, label, items }, index) => {
          const group = menu.group({ id })
          return [
            index > 0 && <div key={`separator-${id}`} mix={menu.separator()} />,
            <div key={id} mix={group}>
              <div mix={group.label()}>{label}</div>
              {items.map(([value, text]) => (
                <div key={value} mix={menu.item(value)}>
                  {text}
                </div>
              ))}
            </div>,
          ]
        })}
      </div>
    </>
  )
}

export { Example }
