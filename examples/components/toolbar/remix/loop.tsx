import { on, type Handle } from "@remix-run/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"

import { useLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = useLog(handle)
  const toolbar = createToolbar(handle, { loop: false })

  return () => (
    <div aria-label="Pages" mix={toolbar.mix.root()}>
      {["First", "Previous", "Next", "Last"].map((label) => (
        <button
          key={label}
          mix={[toolbar.mix.button(), on("click", () => log(`${label} page`))]}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export { Example }
