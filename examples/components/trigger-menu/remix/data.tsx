import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTriggerMenu,
  type TriggerDefinition,
  type TriggerMenuDataItem,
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

const triggers: TriggerDefinition[] = [
  { char: "@", items: people },
  { char: "/", boundary: "start", items: commands },
  { char: "#", items: searchChannels },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const menu = createTriggerMenu(handle, {
    triggers,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Message</label>
        <textarea
          placeholder="Type @, / or #…"
          mix={[field.mix.control(), menu.mix.input()]}
        />
      </div>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.list()}>
            {(menu.content.items as (string | TriggerMenuDataItem)[]).map(
              (entry) => {
                const item =
                  typeof entry === "string"
                    ? { value: entry, label: entry }
                    : entry
                return (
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
                )
              }
            )}
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
