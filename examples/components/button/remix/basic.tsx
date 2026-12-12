import { on, type Handle } from "@remix-run/component"
import { button } from "@ui-sdk/remix/button"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  return () => (
    <button mix={[button(), on("click", () => log("Pressed"))]}>Button</button>
  )
}

export { Example }
