import {
  createCheckboxController,
  type CheckedState,
} from "@ui-sdk/core/checkbox"
import { Check } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  const updates = createCheckboxController()
  let checked: CheckedState = false
  function setChecked(next: typeof checked) {
    checked = next
    update()
  }
  const checkboxOptions = () =>
    ({
      checked,
      onCheckedChange: (next, details) => {
        setChecked(next)
        log(
          `${next === "indeterminate" ? "Mixed" : next ? "Checked" : "Unchecked"} (${details.reason})`
        )
      },
      controller: updates,
    }) satisfies NonNullable<Parameters<typeof createCheckbox>[1]>
  const checkbox = createCheckbox(handle, {
    ...checkboxOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    checkbox.instance.setOptions({
      ...checkboxOptions(),
      id: checkbox.instance.id,
    })
    handle.update()
  }
  return () => (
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
        <button mix={checkbox.mix.root()}>
          {checkbox.indicator().present ? (
            <span mix={checkbox.mix.indicator()}>
              <Icon icon={Check} />
            </span>
          ) : null}
        </button>
        Email me about product updates
      </label>
    </div>
  )
}

export { Example }
