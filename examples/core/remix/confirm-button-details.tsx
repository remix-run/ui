import { on, type Handle } from "@remix-run/component"

import { useLog } from "../../shared/remix/log"
import { createConfirmButton } from "./confirm-button"

function Example(handle: Handle) {
  const log = useLog(handle)
  let locked = false
  const confirm = createConfirmButton(handle, {
    timeout: 2000,
    onArmedChange(armed, details) {
      if (locked) {
        details.cancel()
      }
      log(
        `${armed ? "Arm" : "Disarm"}: ${details.reason}, from ${details.source}${details.canceled ? ", canceled" : ""}`
      )
    },
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <input
            type="checkbox"
            checked={locked}
            mix={on("change", (event) => {
              locked = event.currentTarget.checked
              handle.update()
            })}
          />
          Lock
        </label>
      </div>
      <button mix={confirm.mix.root()}>
        {confirm.state.armed ? "Press Again to Delete" : "Delete"}
      </button>
    </div>
  )
}

export { Example }
