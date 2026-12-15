import { createDialog } from "@ui-sdk/remix/dialog"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const dialog = createDialog(handle, {
    modal: "trap-focus",
    closeOnOutsidePress: false,
  })
  return () => (
    <div data-slot="dialog-frame">
      <button mix={dialog.trigger()}>Delete Draft</button>
      <div mix={dialog.backdrop()} />
      <div mix={dialog.content({ inline: true })}>
        <div data-slot="stack">
          <h2 mix={dialog.title()}>Delete this draft?</h2>
          <p mix={dialog.description()}>
            The preview keeps its dialog inside the frame.
          </p>
        </div>
        <div data-slot="row">
          <button mix={dialog.close()}>Cancel</button>
          <button data-variant="destructive" mix={dialog.close()}>
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
