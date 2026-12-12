import type { Handle } from "@remix-run/component"
import { createButton } from "@ui-sdk/remix/button"
import { ArrowDownToLine, LoaderCircle } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function Example(handle: Handle) {
  const save = createButton(handle, {
    action: () => wait(1500),
    pendingAnnouncement: "Saving",
  })

  return () => (
    <button mix={save.mix.root()}>
      <Icon data-show="idle" icon={ArrowDownToLine} />
      <Icon data-show="pending" data-slot="spinner" icon={LoaderCircle} />
      Save
    </button>
  )
}

export { Example }
