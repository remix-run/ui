import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const dialog = createAlertDialog(handle)
  const keys = "mod+shift+h"
  return () => {
    const shortcut = dialog.shortcut({ shortcut: keys })
    return (
      <>
        <button mix={dialog.trigger({ shortcut: keys })}>
          Clear History
          <kbd mix={shortcut}>{shortcut.state.text}</kbd>
        </button>
        <div mix={dialog.backdrop()} />
        <div mix={dialog.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.title()}>Clear your history?</h2>
            <p mix={dialog.description()}>
              Recent searches and visited pages are removed from this device.
            </p>
          </div>
          <div data-slot="row">
            <button mix={dialog.close()}>Cancel</button>
            <button
              data-variant="solid"
              mix={dialog.close({ value: "confirm" })}
            >
              Clear
            </button>
          </div>
        </div>
      </>
    )
  }
}

export { Example }
