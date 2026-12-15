import { ref, type Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const status = createInput(handle, { defaultValue: "In a meeting" })

  let open = false
  let controls: HTMLDivElement | undefined
  const controlsRef = ref((node: HTMLDivElement) => {
    controls = node
  })

  const popover = createPopover(handle, {
    open,
    onOpenChange(next, details) {
      const target = details.event?.target
      if (
        target instanceof Node &&
        controls?.contains(target) &&
        details.reason !== "escape-key"
      ) {
        details.cancel()
        return
      }
      setOpen(next)
      log(`${next ? "Opened" : "Closed"} (${details.reason})`)
    },
  })
  function setOpen(next: boolean) {
    open = next
    handle.update()
  }
  const checkbox = createCheckbox(handle, {
    checked: open,
    onCheckedChange: (next) => setOpen(next === true),
  })

  return () => {
    popover.setOptions({ open })
    checkbox.setOptions({ checked: open })
    return (
      <div data-slot="stack">
        <div data-slot="controls" mix={controlsRef}>
          <label data-slot="label">
            <button mix={checkbox}>
              <span mix={checkbox.indicator()}>
                <Icon icon={Check} />
              </span>
            </button>
            Open
          </label>
        </div>
        <button mix={popover.trigger()}>Set Status</button>
        <div mix={popover.content()}>
          <h2 mix={popover.title()}>Set a status</h2>
          <p mix={popover.description()}>
            Your team sees it next to your name.
          </p>
          <div mix={field}>
            <field.Context>
              <label mix={field.label()}>Status</label>
              <input mix={status} />
            </field.Context>
          </div>
          <div data-slot="row">
            <button mix={popover.close()}>Cancel</button>
            <button data-variant="solid" mix={popover.close()}>
              Save
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
