import type { Handle } from "remix/component"
import { createSwitch, createSwitchController } from "@ui-sdk/remix/switch"
import { LoaderCircle } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createSwitchController()
  let saving = false
  let timer: ReturnType<typeof setTimeout> | undefined
  const backups = createSwitch(handle, {
    controller,
    onCheckedChange(next, details) {
      if (details.reason === "imperative" && details.source !== "agent") {
        return
      }
      details.cancel()
      if (saving) {
        return
      }
      saving = true
      log("Saving…")
      handle.update()
      timer = setTimeout(() => {
        controller.setChecked(next, { reason: "imperative" })
        saving = false
        log(`Saved: ${next ? "on" : "off"}`)
        handle.update()
      }, 800)
    },
  })

  handle.signal.addEventListener("abort", () => clearTimeout(timer), {
    once: true,
  })

  return () => (
    <label data-slot="label">
      Automatic backups
      <button aria-busy={saving ? "true" : "false"} mix={backups}>
        <span mix={backups.thumb()}>
          {saving && <Icon icon={LoaderCircle} data-slot="spinner" />}
        </span>
      </button>
    </label>
  )
}

export { Example }
