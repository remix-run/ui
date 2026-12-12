import { on, type Handle } from "@remix-run/component"
import { createTabs, createTabsController } from "@ui-sdk/remix/tabs"
import { useLog } from "../../../shared/remix/log"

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
  const log = useLog(handle)
  const controller = createTabsController()
  let value: string | null = "inbox"
  const options = () => ({
    value,
    controller,
    onValueChange(next: string | null, details: { reason: string }) {
      value = next
      tabs.instance.setOptions({ ...options(), id: tabs.instance.id })
      log(`value: ${next} (${details.reason})`)
    },
  })
  const tabs = createTabs(handle, {
    ...options(),
    onPresent: () => handle.update(),
  })
  return () => (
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
      <div mix={tabs.mix.root()}>
        <div aria-label="Mail" mix={tabs.mix.list()}>
          {folders.map((folder) => (
            <button key={folder.value} mix={tabs.mix.tab(folder.value)}>
              {folder.label}
            </button>
          ))}
          <span mix={tabs.mix.indicator()} />
        </div>
        {folders.map(
          ({ value, content }) =>
            tabs.panel(value).present && (
              <div key={value} mix={tabs.mix.panel(value)}>
                {content}
              </div>
            )
        )}
      </div>
    </div>
  )
}

export { Example }
