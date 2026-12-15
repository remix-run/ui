import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTriggerMenu,
  type TriggerDefinition,
} from "@ui-sdk/remix/trigger-menu"

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik" },
]

const commands = ["away", "remind", "search", "status"]

const channels = [
  "announcements",
  "design",
  "design-reviews",
  "engineering",
  "general",
  "launches",
  "support",
]

function searchChannels(query: string, { signal }: { signal: AbortSignal }) {
  return new Promise<string[]>((resolve, reject) => {
    const timer = setTimeout(
      () =>
        resolve(
          channels.filter((channel) => channel.includes(query.toLowerCase()))
        ),
      400
    )
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(signal.reason)
    })
  })
}

const triggers = [
  { char: "@", items: people, maxVisible: 10 },
  { char: "/", boundary: "start", items: commands },
  { char: "#", items: searchChannels },
] satisfies TriggerDefinition[]

function Example(handle: Handle) {
  const field = createField(handle)
  const menu = createTriggerMenu(handle, {
    triggers,
  })
  return () => {
    const content = menu.content()
    return (
      <>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Message</label>
            <textarea placeholder="Type @, / or #…" mix={menu.input()} />
          </field.Context>
        </div>
        <div mix={content}>
          <div mix={menu.list()}>
            {content.state.items.map((entry) => {
              const item =
                typeof entry === "string"
                  ? { value: entry, label: entry }
                  : entry
              return (
                <div
                  key={item.value}
                  mix={menu.item({
                    value: item.value,
                    label: item.label,
                  })}
                >
                  {item.label}
                </div>
              )
            })}
          </div>
        </div>
      </>
    )
  }
}

export { Example }
