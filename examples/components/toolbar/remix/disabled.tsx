import { on, type Handle } from "@remix-run/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"

import { useLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = useLog(handle)
  const toolbar = createToolbar(handle)

  return () => (
    <div aria-label="Message" mix={toolbar.mix.root()}>
      <button mix={[toolbar.mix.button(), on("click", () => log("Reply"))]}>
        Reply
      </button>
      <button
        mix={[
          toolbar.mix.button({ disabled: true }),
          on("click", () => log("Archive")),
        ]}
      >
        Archive
      </button>
      <button
        mix={[
          toolbar.mix.button({ disabled: true, focusableWhenDisabled: false }),
          on("click", () => log("Delete")),
        ]}
      >
        Delete
      </button>
    </div>
  )
}

export { Example }
