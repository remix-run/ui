import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  let open = false
  function setOpen(next: typeof open) {
    open = next
    update()
  }
  const alertDialogOptions = () =>
    ({ open, onOpenChange: setOpen }) satisfies NonNullable<
      Parameters<typeof createAlertDialog>[1]
    >
  const alertDialog = createAlertDialog(handle, {
    ...alertDialogOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    alertDialog.instance.setOptions({
      ...alertDialogOptions(),
      id: alertDialog.instance.id,
    })
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <button mix={alertDialog.mix.trigger()}>Review Changes</button>
      {alertDialog.backdrop().present ? (
        <div mix={alertDialog.mix.backdrop()} />
      ) : null}
      {alertDialog.content().present ? (
        <div mix={alertDialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={alertDialog.mix.title()}>Discard unsaved changes?</h2>
            <p mix={alertDialog.mix.description()}>
              Your edits will be lost if you leave without saving.
            </p>
          </div>
          <div data-slot="row">
            <button mix={alertDialog.mix.close()}>Keep Editing</button>
            <button
              data-variant="solid"
              mix={alertDialog.mix.close({ value: "confirm" })}
            >
              Discard
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
