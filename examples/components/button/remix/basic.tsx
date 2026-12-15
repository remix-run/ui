import { on, type Handle } from "remix/component"
import { createButton } from "@ui-sdk/remix/button"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const button = createButton(handle)
  return () => (
    <button mix={[button, on("click", () => log("Pressed"))]}>Button</button>
  )
}

export { Example }
