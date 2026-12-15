import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const dialog = createAlertDialog(handle)
  return () => (
    <>
      <button mix={dialog.trigger()}>Delete Project</button>
      <div mix={dialog.backdrop()} />
      <div mix={dialog.content()}>
        <div data-slot="stack">
          <h2 mix={dialog.title()}>Delete this project?</h2>
          <p mix={dialog.description()}>
            This permanently deletes the project, its files and its deployment
            history for everyone on your team.
          </p>
        </div>
        <div data-slot="row">
          <button mix={dialog.close()}>Cancel</button>
          <button data-variant="solid" mix={dialog.close({ value: "confirm" })}>
            Delete
          </button>
        </div>
      </div>
    </>
  )
}

export { Example }
