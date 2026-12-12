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
  const alertDialog1 = createAlertDialog(handle, {
    onOpenChange: (nested, details) => {
      if (!nested && details.returnValue === "confirm") {
        setOpen(false)
      }
    },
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
    <>
      <button mix={alertDialog.mix.trigger()}>Delete Workspace</button>
      {alertDialog.backdrop().present ? (
        <div mix={alertDialog.mix.backdrop()} />
      ) : null}
      {alertDialog.content().present ? (
        <div mix={alertDialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={alertDialog.mix.title()}>Delete this workspace?</h2>
            <p mix={alertDialog.mix.description()}>
              All 12 projects and their deployments will be deleted for everyone
              on your team.
            </p>
          </div>
          <div data-slot="row">
            <button mix={alertDialog.mix.close()}>Cancel</button>

            <button data-variant="solid" mix={alertDialog1.mix.trigger()}>
              Delete
            </button>
            {alertDialog1.backdrop().present ? (
              <div mix={alertDialog1.mix.backdrop()} />
            ) : null}
            {alertDialog1.content().present ? (
              <div mix={alertDialog1.mix.content()}>
                <div data-slot="stack">
                  <h2 mix={alertDialog1.mix.title()}>
                    Are you absolutely sure?
                  </h2>
                  <p mix={alertDialog1.mix.description()}>
                    There's no way to get the workspace back.
                  </p>
                </div>
                <div data-slot="row">
                  <button mix={alertDialog1.mix.close()}>Go Back</button>
                  <button
                    data-variant="solid"
                    mix={alertDialog1.mix.close({ value: "confirm" })}
                  >
                    Delete Workspace
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
