import { getLog } from "../../../shared/remix/log"
import { createDialog } from "@ui-sdk/remix/dialog"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
  const dialog = createDialog(handle, {
    onOpenChangeComplete: (open) =>
      log(open ? "Finished opening" : "Finished closing"),
  })
  return () => (
    <>
      <button mix={dialog.trigger()}>Slide In</button>
      <div mix={dialog.backdrop()} />
      <div mix={dialog.content({ keepMounted: true })}>
        <div data-slot="stack">
          <h2 mix={dialog.title()}>Slide and fade</h2>
          <p mix={dialog.description()}>
            300ms in and out. Focus returns as soon as it starts closing.
          </p>
        </div>
        <div data-slot="row">
          <button data-variant="solid" mix={dialog.close()}>
            Close
          </button>
        </div>
      </div>
    </>
  )
}

export { Example }
