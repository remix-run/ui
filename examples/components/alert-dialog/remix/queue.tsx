import { getLog } from "../../../shared/remix/log"
import { createConfirm, createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { on, type Handle } from "remix/component"

function Example(handle: Handle) {
  const confirm = createConfirm<{
    name: string
  }>()
  const log = getLog(handle)
  async function review() {
    const acme = confirm({ name: "Acme" })
    const globex = confirm({ name: "Globex" })
    const [first, second] = await Promise.all([acme, globex])
    log(`Acme: ${first ? "confirmed" : "canceled"}`)
    log(`Globex: ${second ? "confirmed" : "canceled"}`)
  }
  const dialog = createAlertDialog(handle, {
    controller: confirm.controller,
  })
  return () => {
    const content = dialog.content()
    return (
      <div data-slot="stack">
        <button type="button" mix={on("click", review)}>
          Review Two Projects
        </button>

        <div mix={dialog.backdrop()} />
        <div mix={content}>
          <div data-slot="stack">
            <h2 mix={dialog.title()}>Archive {content.state.payload?.name}?</h2>
            <p mix={dialog.description()}>
              Archived projects leave the active list. You can restore them
              later.
            </p>
          </div>
          <div data-slot="row">
            <button mix={dialog.close()}>Cancel</button>
            <button
              data-variant="solid"
              mix={dialog.close({ value: "confirm" })}
            >
              Archive
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
