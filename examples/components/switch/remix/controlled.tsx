import { on, type Handle } from "remix/component"
import { createSwitch, createSwitchController } from "@ui-sdk/remix/switch"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createSwitchController()
  let checked = true

  const wifi = createSwitch(handle, {
    checked,
    controller,
    onCheckedChange(next, details) {
      checked = next
      handle.update()
      log(`${next ? "On" : "Off"} (${details.reason})`)
    },
  })

  return () => {
    wifi.setOptions({ checked })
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
        <label data-slot="label">
          Wi-Fi
          <button mix={wifi}>
            <span mix={wifi.thumb()} />
          </button>
        </label>
      </div>
    )
  }
}

export { Example }
