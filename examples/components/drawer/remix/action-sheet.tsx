import { createDrawerController, createDrawer } from "@ui-sdk/remix/drawer"
import { getLog } from "../../../shared/remix/log"
import { on, type Handle } from "remix/component"

type PhotoAction = "share" | "duplicate" | "delete" | "cancel"
function Example(handle: Handle) {
  const photoActions = createDrawerController<undefined, PhotoAction>()
  const log = getLog(handle)
  async function choose() {
    const { returnValue = "cancel" } = await photoActions.open()
    log(returnValue === "cancel" ? "Canceled" : `Chose ${returnValue}`)
  }
  const drawer = createDrawer(handle, {
    controller: photoActions,
  })
  return () => (
    <div data-slot="row">
      <button type="button" mix={on("click", choose)}>
        Photo Options
      </button>

      <div mix={drawer.backdrop()} />
      <div mix={drawer.content()}>
        <div data-slot="stack">
          <h2 mix={drawer.title()}>Beach.jpg</h2>
          <p mix={drawer.description()}>Taken today at 9:41.</p>
        </div>
        <div data-slot="stack">
          <button mix={drawer.close({ value: "share" })}>Share</button>
          <button mix={drawer.close({ value: "duplicate" })}>Duplicate</button>
          <button mix={drawer.close({ value: "delete" })}>Delete</button>
          <button mix={drawer.close({ value: "cancel" })}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

export { Example }
