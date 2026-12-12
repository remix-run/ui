import { type Handle } from "@remix-run/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const topics = [
  { label: "Product updates", checked: true },
  { label: "Security alerts", checked: true },
  { label: "Weekly digest", checked: false },
]

function Topic(handle: Handle<{ topic: (typeof topics)[number] }>) {
  const checkbox = createCheckbox(handle, {
    defaultChecked: handle.props.topic.checked,
    onChange: () => handle.update(),
  })

  return () => (
    <label data-slot="label">
      <button mix={checkbox.mix.root()}>
        {checkbox.indicator.present && (
          <span mix={checkbox.mix.indicator()}>
            <Icon icon={Check} />
          </span>
        )}
      </button>
      {handle.props.topic.label}
    </label>
  )
}

function Example(handle: Handle) {
  const log = useLog(handle)
  const toggle = createCheckbox(handle, {
    onCheckedChange(next) {
      dialog.api.setOpen(next === true)
    },
    onChange: () => handle.update(),
  })
  const dialog = createDialog(handle, {
    onOpenChange(next, details) {
      toggle.api.setChecked(next)
      log(`${next ? "Opened" : "Closed"} (${details.reason})`)
    },
    onOpenChangeComplete(next) {
      log(next ? "Finished opening" : "Finished closing")
    },
    onChange: () => handle.update(),
  })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <button mix={toggle.mix.root()}>
            {toggle.indicator.present && (
              <span mix={toggle.mix.indicator()}>
                <Icon icon={Check} />
              </span>
            )}
          </button>
          Open
        </label>
      </div>

      <button mix={dialog.mix.trigger()}>Notification Settings</button>
      {dialog.backdrop.present && <div mix={dialog.mix.backdrop()} />}
      {dialog.content.present && (
        <div mix={dialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.mix.title()}>Notification settings</h2>
            <p mix={dialog.mix.description()}>
              Choose what we email you about.
            </p>
          </div>
          <div data-slot="stack">
            {topics.map((topic) => (
              <Topic key={topic.label} topic={topic} />
            ))}
          </div>
          <div data-slot="row">
            <button data-variant="solid" mix={dialog.mix.close()}>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export { Example }
