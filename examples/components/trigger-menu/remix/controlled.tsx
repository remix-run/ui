import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"
import { getLog } from "../../../shared/remix/log"

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik" },
]

const commands = [
  {
    value: "status",
    label: "status",
    arguments: [
      {
        name: "status",
        hint: "<status>",
        required: true,
        items: ["available", "busy", "away"].map((value) => ({
          value,
          label: value,
        })),
      },
    ],
  },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  let open = false

  const menu = createTriggerMenu(handle, {
    triggers: [
      { char: "@", items: people },
      { char: "/", boundary: "start", items: commands },
    ],
    open,
    onOpenChange(next, details) {
      open = next
      log(`${next ? "Opening" : "Closing"} (${details.reason})`)
      handle.update()
    },
    onOpenChangeComplete: (next) => log(next ? "Open" : "Closed"),
    onQueryChange: (query, details) =>
      log(
        `Query “${query}”${details.argument ? ` for ${details.argument}` : ""}`
      ),
    shortcut: "ctrl+j",
  })

  return () => {
    menu.setOptions({ open })
    const content = menu.content()
    return (
      <>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Message</label>
            <textarea placeholder="Type @ or /…" mix={menu.input()} />
          </field.Context>
        </div>
        <div mix={content}>
          <div mix={menu.list()}>
            {content.state.items.map((item) => (
              <div
                key={item.value}
                mix={menu.item({
                  value: item.value,
                  label: item.label,
                })}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </>
    )
  }
}

export { Example }
