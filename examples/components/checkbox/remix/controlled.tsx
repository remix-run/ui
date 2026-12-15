import {
  createCheckbox,
  createCheckboxController,
  type CheckedState,
} from "@ui-sdk/remix/checkbox"
import { Check } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
  const updates = createCheckboxController()
  let checked: CheckedState = false

  const checkbox = createCheckbox(handle, {
    checked,
    onCheckedChange: (next, details) => {
      checked = next
      handle.update()
      log(
        `${next === "indeterminate" ? "Mixed" : next ? "Checked" : "Unchecked"} (${details.reason})`
      )
    },
    controller: updates,
  })
  return () => {
    checkbox.setOptions({ checked })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              updates.toggle()
            })}
          >
            Toggle
          </button>
        </div>
        <label data-slot="label">
          <button mix={checkbox}>
            <span mix={checkbox.indicator()}>
              <Icon icon={Check} />
            </span>
          </button>
          Email me about product updates
        </label>
      </div>
    )
  }
}

export { Example }
