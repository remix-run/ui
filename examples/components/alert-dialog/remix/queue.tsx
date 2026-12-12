import { useLog } from "../../../shared/remix/log"
import { createConfirm, createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { on, type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const confirm = createConfirm<{
    name: string
  }>()
  const log = useLog(handle)
  async function review() {
    const acme = confirm({ name: "Acme" })
    const globex = confirm({ name: "Globex" })
    const [first, second] = await Promise.all([acme, globex])
    log(`Acme: ${first ? "confirmed" : "canceled"}`)
    log(`Globex: ${second ? "confirmed" : "canceled"}`)
  }
  const alertDialog = createAlertDialog(handle, {
    controller: confirm.controller,
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <button type="button" mix={on("click", review)}>
        Review Two Projects
      </button>

      {alertDialog.backdrop().present ? (
        <div mix={alertDialog.mix.backdrop()} />
      ) : null}
      {alertDialog.content().present ? (
        <div mix={alertDialog.mix.content()}>
          {
            <>
              <div data-slot="stack">
                <h2 mix={alertDialog.mix.title()}>
                  Archive{" "}
                  {
                    (
                      alertDialog.content.payload as
                        { name: string } | undefined
                    )?.name
                  }
                  ?
                </h2>
                <p mix={alertDialog.mix.description()}>
                  Archived projects leave the active list. You can restore them
                  later.
                </p>
              </div>
              <div data-slot="row">
                <button mix={alertDialog.mix.close()}>Cancel</button>
                <button
                  data-variant="solid"
                  mix={alertDialog.mix.close({ value: "confirm" })}
                >
                  Archive
                </button>
              </div>
            </>
          }
        </div>
      ) : null}
    </div>
  )
}

export { Example }
