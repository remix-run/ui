import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTriggerMenu,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"
import { useLog } from "../../../shared/remix/log"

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
  const log = useLog(handle)
  const field = createField(handle)
  let open = false
  const options = () => ({
    triggers: [
      { char: "@", items: people },
      { char: "/", boundary: "start" as const, items: commands },
    ],
    open,
    onOpenChange(next: boolean, details: { reason: string }) {
      open = next
      log(`${next ? "Opening" : "Closing"} (${details.reason})`)
      menu.instance.setOptions({ ...options(), id: menu.instance.id })
    },
    onOpenChangeComplete: (next: boolean) => log(next ? "Open" : "Closed"),
    onQueryChange: (query: string, details: { argument?: string }) =>
      log(
        `Query “${query}”${details.argument ? ` for ${details.argument}` : ""}`
      ),
    shortcut: "ctrl+j",
  })
  const menu = createTriggerMenu(handle, {
    ...options(),
    onChange: () => handle.update(),
  })

  return () => (
    <>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Message</label>
        <textarea
          placeholder="Type @ or /…"
          mix={[field.mix.control(), menu.mix.input()]}
        />
      </div>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.list()}>
            {(menu.content.items as TriggerMenuDataItem[]).map((item) => (
              <div
                key={item.value}
                mix={menu.mix.item({
                  value: item.value,
                  label: item.label,
                  disabled: item.disabled,
                })}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
