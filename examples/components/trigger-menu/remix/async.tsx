import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTriggerMenu,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"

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
  return new Promise<{ value: string; label: string }[]>((resolve, reject) => {
    const timer = setTimeout(
      () =>
        resolve(
          channels
            .filter((channel) => channel.includes(query.toLowerCase()))
            .map((channel) => ({ value: channel, label: channel }))
        ),
      600
    )
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(signal.reason)
    })
  })
}

function Example(handle: Handle) {
  const field = createField(handle)
  const menu = createTriggerMenu(handle, {
    triggers: [{ char: "#", type: "channel", items: searchChannels }],
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Message</label>
        <textarea
          placeholder="Type # to link a channel…"
          mix={[field.mix.control(), menu.mix.input()]}
        />
      </div>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.status()}>
            {menu.status.loading
              ? "Loading channels…"
              : menu.status.count
                ? `${menu.status.count} ${menu.status.count === 1 ? "channel" : "channels"}`
                : ""}
          </div>
          {menu.empty.present && !menu.empty.loading && (
            <div mix={menu.mix.empty()}>
              No channels match “{menu.empty.query}”
            </div>
          )}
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
