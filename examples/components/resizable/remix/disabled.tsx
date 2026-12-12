import type { Handle } from "@remix-run/component"
import { createResizable } from "@ui-sdk/remix/resizable"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const layout = createResizable(handle)
  const checkbox = createCheckbox(handle, {
    onCheckedChange(next) {
      layout.instance.setOptions({
        id: layout.instance.id,
        disabled: next === true,
      })
    },
    onChange: () => handle.update(),
  })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <button mix={checkbox.mix.root()}>
            {checkbox.indicator.present && (
              <span mix={checkbox.mix.indicator()}>
                <Icon icon={Check} />
              </span>
            )}
          </button>
          Lock layout
        </label>
      </div>
      <div mix={layout.mix.root()}>
        <div mix={layout.mix.panel({ id: "pinned", minSize: 15 })}>
          <h3>Pinned</h3>
          <span data-slot="hint">2 notes</span>
        </div>
        <div
          aria-label="Resize pinned"
          mix={layout.mix.handle({ disabled: true })}
        />
        <div mix={layout.mix.panel({ id: "inbox", minSize: 15 })}>
          <h3>Inbox</h3>
          <span data-slot="hint">3 unread</span>
        </div>
        <div aria-label="Resize inbox" mix={layout.mix.handle()} />
        <div mix={layout.mix.panel({ id: "message", minSize: 15 })}>
          <h3>Message</h3>
          <span data-slot="hint">From Kofi Mensah</span>
        </div>
      </div>
    </div>
  )
}

export { Example }
