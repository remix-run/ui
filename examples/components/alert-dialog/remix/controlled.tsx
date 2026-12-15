import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  let open = false

  const dialog = createAlertDialog(handle, {
    open,
    onOpenChange: (next) => {
      open = next
      handle.update()
    },
  })
  return () => {
    dialog.setOptions({ open })
    return (
      <div data-slot="stack">
        <button mix={dialog.trigger()}>Review Changes</button>
        <div mix={dialog.backdrop()} />
        <div mix={dialog.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.title()}>Discard unsaved changes?</h2>
            <p mix={dialog.description()}>
              Your edits will be lost if you leave without saving.
            </p>
          </div>
          <div data-slot="row">
            <button mix={dialog.close()}>Keep Editing</button>
            <button
              data-variant="solid"
              mix={dialog.close({ value: "confirm" })}
            >
              Discard
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
