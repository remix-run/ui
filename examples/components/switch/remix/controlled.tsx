import { on, type Handle } from "@remix-run/component"
import { createSwitch, createSwitchController } from "@ui-sdk/remix/switch"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const controller = createSwitchController()
  let checked = true
  const options = () => ({
    checked,
    controller,
    onCheckedChange(next: boolean, details: { reason: string }) {
      checked = next
      wifi.instance.setOptions({ ...options(), id: wifi.instance.id })
      log(`${next ? "On" : "Off"} (${details.reason})`)
    },
  })
  const wifi = createSwitch(handle, options())

  return () => (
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
        <button mix={wifi.mix.root()}>
          <span mix={wifi.mix.thumb()} />
        </button>
      </label>
    </div>
  )
}

export { Example }
