import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  let open = false
  function setOpen(next: typeof open) {
    open = next
    handle.update()
  }

  const outer = createAlertDialog(handle, {
    open,
    onOpenChange: setOpen,
  })
  const inner = createAlertDialog(handle, {
    onOpenChange: (nested, details) => {
      if (!nested && details.returnValue === "confirm") {
        setOpen(false)
      }
    },
  })
  return () => {
    outer.setOptions({ open })
    return (
      <>
        <button mix={outer.trigger()}>Delete Workspace</button>
        <div mix={outer.backdrop()} />
        <div mix={outer.content()}>
          <div data-slot="stack">
            <h2 mix={outer.title()}>Delete this workspace?</h2>
            <p mix={outer.description()}>
              All 12 projects and their deployments will be deleted for everyone
              on your team.
            </p>
          </div>
          <div data-slot="row">
            <button mix={outer.close()}>Cancel</button>

            <button data-variant="solid" mix={inner.trigger()}>
              Delete
            </button>
            <div mix={inner.backdrop()} />
            <div mix={inner.content()}>
              <div data-slot="stack">
                <h2 mix={inner.title()}>Are you absolutely sure?</h2>
                <p mix={inner.description()}>
                  There's no way to get the workspace back.
                </p>
              </div>
              <div data-slot="row">
                <button mix={inner.close()}>Go Back</button>
                <button
                  data-variant="solid"
                  mix={inner.close({ value: "confirm" })}
                >
                  Delete Workspace
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }
}

export { Example }
