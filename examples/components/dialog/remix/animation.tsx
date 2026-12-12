import { useLog } from "../../../shared/remix/log"
import { createDialog } from "@ui-sdk/remix/dialog"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  const dialog = createDialog(handle, {
    onOpenChangeComplete: (open) =>
      log(open ? "Finished opening" : "Finished closing"),
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={dialog.mix.trigger()}>Slide In</button>
      {dialog.backdrop().present ? <div mix={dialog.mix.backdrop()} /> : null}
      {dialog.content({ keepMounted: true }).present ? (
        <div mix={dialog.mix.content({ keepMounted: true })}>
          <div data-slot="stack">
            <h2 mix={dialog.mix.title()}>Slide and fade</h2>
            <p mix={dialog.mix.description()}>
              300ms in and out. Focus returns as soon as it starts closing.
            </p>
          </div>
          <div data-slot="row">
            <button data-variant="solid" mix={dialog.mix.close()}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
