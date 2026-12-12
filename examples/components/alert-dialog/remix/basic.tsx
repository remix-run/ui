import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const alertDialog = createAlertDialog(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={alertDialog.mix.trigger()}>Delete Project</button>
      {alertDialog.backdrop().present ? (
        <div mix={alertDialog.mix.backdrop()} />
      ) : null}
      {alertDialog.content().present ? (
        <div mix={alertDialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={alertDialog.mix.title()}>Delete this project?</h2>
            <p mix={alertDialog.mix.description()}>
              This permanently deletes the project, its files and its deployment
              history for everyone on your team.
            </p>
          </div>
          <div data-slot="row">
            <button mix={alertDialog.mix.close()}>Cancel</button>
            <button
              data-variant="solid"
              mix={alertDialog.mix.close({ value: "confirm" })}
            >
              Delete
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
