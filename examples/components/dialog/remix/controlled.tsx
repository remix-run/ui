import { type Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const topics = [
  { label: "Product updates", checked: true },
  { label: "Security alerts", checked: true },
  { label: "Weekly digest", checked: false },
]

function Topic(handle: Handle<{ topic: (typeof topics)[number] }>) {
  const checkbox = createCheckbox(handle, {
    defaultChecked: handle.props.topic.checked,
  })

  return () => (
    <label data-slot="label">
      <button mix={checkbox}>
        <span mix={checkbox.indicator()}>
          <Icon icon={Check} />
        </span>
      </button>
      {handle.props.topic.label}
    </label>
  )
}

function Example(handle: Handle) {
  const log = getLog(handle)
  const toggle = createCheckbox(handle, {
    onCheckedChange(next) {
      dialog.api.setOpen(next === true)
    },
  })
  const dialog = createDialog(handle, {
    onOpenChange(next, details) {
      toggle.api.setChecked(next)
      log(`${next ? "Opened" : "Closed"} (${details.reason})`)
    },
    onOpenChangeComplete(next) {
      log(next ? "Finished opening" : "Finished closing")
    },
  })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <button mix={toggle}>
            <span mix={toggle.indicator()}>
              <Icon icon={Check} />
            </span>
          </button>
          Open
        </label>
      </div>

      <button mix={dialog.trigger()}>Notification Settings</button>
      <div mix={dialog.backdrop()} />
      <div mix={dialog.content()}>
        <div data-slot="stack">
          <h2 mix={dialog.title()}>Notification settings</h2>
          <p mix={dialog.description()}>Choose what we email you about.</p>
        </div>
        <div data-slot="stack">
          {topics.map((topic) => (
            <Topic key={topic.label} topic={topic} />
          ))}
        </div>
        <div data-slot="row">
          <button data-variant="solid" mix={dialog.close()}>
            Done
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
