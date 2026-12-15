import { on, type Handle } from "remix/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"

import { getLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = getLog(handle)
  const toolbar = createToolbar(handle)

  return () => (
    <div aria-label="Message" mix={toolbar}>
      <button mix={[toolbar.button(), on("click", () => log("Reply"))]}>
        Reply
      </button>
      <button
        mix={[
          toolbar.button({ disabled: true }),
          on("click", () => log("Archive")),
        ]}
      >
        Archive
      </button>
      <button
        mix={[
          toolbar.button({ disabled: true, focusableWhenDisabled: false }),
          on("click", () => log("Delete")),
        ]}
      >
        Delete
      </button>
    </div>
  )
}

export { Example }
