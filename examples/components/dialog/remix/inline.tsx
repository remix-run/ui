import { createDialog } from "@ui-sdk/remix/dialog"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const dialog = createDialog(handle, {
    modal: "trap-focus",
    closeOnOutsidePress: false,
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="dialog-frame">
      <button mix={dialog.mix.trigger()}>Delete Draft</button>
      {dialog.backdrop().present ? <div mix={dialog.mix.backdrop()} /> : null}
      {dialog.content({ inline: true }).present ? (
        <div mix={dialog.mix.content({ inline: true })}>
          <div data-slot="stack">
            <h2 mix={dialog.mix.title()}>Delete this draft?</h2>
            <p mix={dialog.mix.description()}>
              The preview keeps its dialog inside the frame.
            </p>
          </div>
          <div data-slot="row">
            <button mix={dialog.mix.close()}>Cancel</button>
            <button data-variant="destructive" mix={dialog.mix.close()}>
              Delete
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
