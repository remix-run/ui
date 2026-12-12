import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const alertDialog = createAlertDialog(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={alertDialog.mix.trigger({ shortcut: "mod+shift+h" })}>
        Clear History
        <kbd mix={alertDialog.mix.shortcut()} />
      </button>
      {alertDialog.backdrop().present ? (
        <div mix={alertDialog.mix.backdrop()} />
      ) : null}
      {alertDialog.content().present ? (
        <div mix={alertDialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={alertDialog.mix.title()}>Clear your history?</h2>
            <p mix={alertDialog.mix.description()}>
              Recent searches and visited pages are removed from this device.
            </p>
          </div>
          <div data-slot="row">
            <button mix={alertDialog.mix.close()}>Cancel</button>
            <button
              data-variant="solid"
              mix={alertDialog.mix.close({ value: "confirm" })}
            >
              Clear
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
