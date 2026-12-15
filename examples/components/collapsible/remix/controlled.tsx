import {
  createCollapsibleController,
  createCollapsible,
} from "@ui-sdk/remix/collapsible"
import { ChevronDown } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

const recoveryCodes = ["7KQ2-M9XD", "P4TR-8HZC", "W3NB-6JUE", "C5YF-2LSA"]
function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createCollapsibleController()
  let open = false

  const collapsible = createCollapsible(handle, {
    open,
    onOpenChange: (next, details) => {
      open = next
      handle.update()
      log(`${next ? "Opened" : "Closed"} (${details.reason})`)
    },
    controller,
  })
  return () => {
    collapsible.setOptions({ open })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              controller.toggle()
            })}
          >
            Toggle
          </button>
        </div>
        <div data-variant="card" mix={collapsible}>
          <button mix={collapsible.trigger()}>
            <span data-slot="stack">
              <span>Recovery codes</span>
              <span data-slot="hint">Each code signs you in once</span>
            </span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={collapsible.panel()}>
            <div data-slot="stack">
              <ul>
                {recoveryCodes.map((code) => (
                  <li key={code}>{code}</li>
                ))}
              </ul>
              <button
                type="button"
                mix={on("click", () => {
                  controller.close()
                })}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
