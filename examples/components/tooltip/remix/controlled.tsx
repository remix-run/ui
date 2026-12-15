import { ref, type Handle } from "remix/component"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  let open = false
  let controls: HTMLDivElement | undefined
  const controlsRef = ref((element: HTMLDivElement) => {
    controls = element
  })

  function setOpen(next: boolean) {
    open = next
    handle.update()
  }

  const checkbox = createCheckbox(handle, {
    checked: open,
    onCheckedChange: (next) => setOpen(next === true),
  })

  const tip = createTooltip(handle, {
    open,
    onOpenChange(next, details) {
      const target = details.event?.target
      if (
        target instanceof Node &&
        controls?.contains(target) &&
        details.reason !== "escape-key"
      ) {
        return details.cancel()
      }
      setOpen(next)
      log(`${next ? "Opened" : "Closed"} (${details.reason})`)
    },
  })

  return () => {
    checkbox.setOptions({ checked: open })
    tip.setOptions({ open })
    return (
      <div data-slot="stack">
        <div data-slot="controls" mix={controlsRef}>
          <label data-slot="label">
            <button type="button" mix={checkbox}>
              <span mix={checkbox.indicator()}>
                <Icon icon={Check} />
              </span>
            </button>
            Open
          </label>
        </div>
        <button mix={tip.trigger()}>Export</button>
        <div mix={tip.content()}>Download as CSV</div>
      </div>
    )
  }
}

export { Example }
