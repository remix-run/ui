import type { Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { useLog } from "../../../shared/remix/log"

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
  const log = useLog(handle)
  const menu = createMenu(handle, {
    onPresent: () => handle.update(),
    onAction: (value) => log(`Chose ${value}`),
  })

  return () => (
    <>
      <button mix={menu.mix.trigger()}>Open Menu</button>
      {menu.content.present && (
        <div mix={menu.mix.content()}>
          {groups.flatMap(({ id, label, items }, index) => [
            index > 0 && (
              <div key={`separator-${id}`} mix={menu.mix.separator()} />
            ),
            <div key={id} mix={menu.mix.group({ id })}>
              <div mix={menu.mix.groupLabel({ id: id, group: id })}>
                {label}
              </div>
              {items.map(([value, text]) => (
                <div key={value} mix={menu.mix.item(value)}>
                  {text}
                </div>
              ))}
            </div>,
          ])}
        </div>
      )}
    </>
  )
}

export { Example }
