import type { Handle } from "remix/component"
import { createButton } from "@ui-sdk/remix/button"
import { getLog } from "../../../shared/remix/log"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function Example(handle: Handle) {
  const log = getLog(handle)
  const save = createButton(handle, {
    async action() {
      await wait(1000)
      log("Couldn't save. Check your connection and try again.")
      throw new Error("Couldn't save")
    },
  })

  return () => {
    const root = save.root()
    return (
      <div data-slot="stack">
        <button mix={root}>
          {root.state.pending
            ? "Saving…"
            : root.state.error
              ? "Try Again"
              : "Save Changes"}
        </button>
      </div>
    )
  }
}

export { Example }
