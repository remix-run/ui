import { on, type Handle } from "remix/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"

import { getLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = getLog(handle)
  const toolbar = createToolbar(handle, { loop: false })

  return () => (
    <div aria-label="Pages" mix={toolbar}>
      {["First", "Previous", "Next", "Last"].map((label) => (
        <button
          key={label}
          mix={[toolbar.button(), on("click", () => log(`${label} page`))]}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export { Example }
