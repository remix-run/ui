import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const alertDialog = createAlertDialog(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={alertDialog.mix.trigger()}>Leave Workspace</button>
      {alertDialog.backdrop().present ? (
        <div mix={alertDialog.mix.backdrop()} />
      ) : null}
      {alertDialog.content().present ? (
        <div mix={alertDialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={alertDialog.mix.title()}>Leave this workspace?</h2>
            <p mix={alertDialog.mix.description()}>
              You'll lose access to its projects until someone invites you
              again.
            </p>
          </div>
          <div data-slot="row">
            <button mix={alertDialog.mix.close()}>Cancel</button>
            <button
              data-variant="solid"
              mix={alertDialog.mix.close({ value: "confirm" })}
            >
              Leave
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
