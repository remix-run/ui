import { createDrawerController, createDrawer } from "@ui-sdk/remix/drawer"
import { useLog } from "../../../shared/remix/log"
import { on, type Handle } from "@remix-run/component"

type PhotoAction = "share" | "duplicate" | "delete" | "cancel"
function Example(handle: Handle) {
  const photoActions = createDrawerController<undefined, PhotoAction>()
  const log = useLog(handle)
  async function choose() {
    const { returnValue = "cancel" } = await photoActions.open()
    log(returnValue === "cancel" ? "Canceled" : `Chose ${returnValue}`)
  }
  const drawer = createDrawer(handle, {
    controller: photoActions,
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="row">
      <button type="button" mix={on("click", choose)}>
        Photo Options
      </button>

      {drawer.backdrop().present ? <div mix={drawer.mix.backdrop()} /> : null}
      {drawer.content().present ? (
        <div mix={drawer.mix.content()}>
          <div data-slot="stack">
            <h2 mix={drawer.mix.title()}>Beach.jpg</h2>
            <p mix={drawer.mix.description()}>Taken today at 9:41.</p>
          </div>
          <div data-slot="stack">
            <button mix={drawer.mix.close({ value: "share" })}>Share</button>
            <button mix={drawer.mix.close({ value: "duplicate" })}>
              Duplicate
            </button>
            <button mix={drawer.mix.close({ value: "delete" })}>Delete</button>
            <button mix={drawer.mix.close({ value: "cancel" })}>Cancel</button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
