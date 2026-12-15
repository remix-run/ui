import { on, type Handle } from "remix/component"
import { createTabs, createTabsController } from "@ui-sdk/remix/tabs"
import { getLog } from "../../../shared/remix/log"

const folders = [
  {
    value: "inbox",
    label: "Inbox",
    content: "3 unread messages from Hollis Grant and Inès Moreau.",
  },
  {
    value: "drafts",
    label: "Drafts",
    content: "2 drafts, the last one edited yesterday at 4:12 PM.",
  },
  {
    value: "sent",
    label: "Sent",
    content: "12 messages sent this week, all delivered.",
  },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createTabsController()
  let value: string | null = "inbox"

  const tabs = createTabs(handle, {
    value,
    controller,
    onValueChange(next, details) {
      value = next
      handle.update()
      log(`value: ${next} (${details.reason})`)
    },
  })
  return () => {
    tabs.setOptions({ value })
    return (
      <div>
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              controller.select("sent")
            })}
          >
            Show Sent Mail
          </button>
        </div>
        <div mix={tabs}>
          <div aria-label="Mail" mix={tabs.list()}>
            {folders.map((folder) => (
              <button key={folder.value} mix={tabs.tab(folder.value)}>
                {folder.label}
              </button>
            ))}
            <span mix={tabs.indicator()} />
          </div>
          {folders.map(({ value, content }) => (
            <div key={value} mix={tabs.panel(value)}>
              {content}
            </div>
          ))}
        </div>
      </div>
    )
  }
}

export { Example }
