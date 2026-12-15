import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const dialog = createAlertDialog(handle)
  return () => (
    <>
      <button mix={dialog.trigger()}>Leave Workspace</button>
      <div mix={dialog.backdrop()} />
      <div mix={dialog.content()}>
        <div data-slot="stack">
          <h2 mix={dialog.title()}>Leave this workspace?</h2>
          <p mix={dialog.description()}>
            You'll lose access to its projects until someone invites you again.
          </p>
        </div>
        <div data-slot="row">
          <button mix={dialog.close()}>Cancel</button>
          <button data-variant="solid" mix={dialog.close({ value: "confirm" })}>
            Leave
          </button>
        </div>
      </div>
    </>
  )
}

export { Example }
