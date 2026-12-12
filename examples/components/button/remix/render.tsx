import type { Handle } from "@remix-run/component"
import { createButton } from "@ui-sdk/remix/button"
import { useLog } from "../../../shared/remix/log"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function Example(handle: Handle) {
  const log = useLog(handle)
  const save = createButton(handle, {
    async action() {
      await wait(1000)
      log("Couldn't save. Check your connection and try again.")
      throw new Error("Couldn't save")
    },
    onChange: () => handle.update(),
  })

  return () => (
    <div data-slot="stack">
      <button mix={save.mix.root()}>
        {save.root.pending
          ? "Saving…"
          : save.root.error
            ? "Try Again"
            : "Save Changes"}
      </button>
    </div>
  )
}

export { Example }
