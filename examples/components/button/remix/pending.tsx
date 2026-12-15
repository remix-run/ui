import type { Handle } from "remix/component"
import { createButton } from "@ui-sdk/remix/button"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function Example(handle: Handle) {
  const save = createButton(handle, {
    action: () => wait(1500),
    pendingAnnouncement: "Saving",
  })

  return () => <button mix={save}>Save</button>
}

export { Example }
