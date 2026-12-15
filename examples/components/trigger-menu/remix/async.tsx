import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"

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
  })
  return () => {
    const content = menu.content()
    const status = menu.status()
    const empty = menu.empty()
    return (
      <>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Message</label>
            <textarea
              placeholder="Type # to link a channel…"
              mix={menu.input()}
            />
          </field.Context>
        </div>
        <div mix={content}>
          <div mix={status}>
            {status.state.loading
              ? "Loading channels…"
              : status.state.count
                ? `${status.state.count} ${status.state.count === 1 ? "channel" : "channels"}`
                : ""}
          </div>
          {!empty.state.loading && (
            <div mix={empty}>No channels match “{empty.state.query}”</div>
          )}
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
