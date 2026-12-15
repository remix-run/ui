import type { Handle } from "remix/component"
import { createResizable } from "@ui-sdk/remix/resizable"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  let disabled = false
  const layout = createResizable(handle, { disabled })
  const checkbox = createCheckbox(handle, {
    onCheckedChange(next) {
      disabled = next === true
      handle.update()
    },
  })

  return () => {
    layout.setOptions({ disabled })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <label data-slot="label">
            <button mix={checkbox}>
              <span mix={checkbox.indicator()}>
                <Icon icon={Check} />
              </span>
            </button>
            Lock layout
          </label>
        </div>
        <div mix={layout}>
          <div mix={layout.panel({ id: "pinned", minSize: 15 })}>
            <h3>Pinned</h3>
            <span data-slot="hint">2 notes</span>
          </div>
          <div
            aria-label="Resize pinned"
            mix={layout.handle({ disabled: true })}
          />
          <div mix={layout.panel({ id: "inbox", minSize: 15 })}>
            <h3>Inbox</h3>
            <span data-slot="hint">3 unread</span>
          </div>
          <div aria-label="Resize inbox" mix={layout.handle()} />
          <div mix={layout.panel({ id: "message", minSize: 15 })}>
            <h3>Message</h3>
            <span data-slot="hint">From Kofi Mensah</span>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
