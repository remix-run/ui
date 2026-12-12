import { createRoot, type Handle } from "@remix-run/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createSelect } from "@ui-sdk/remix/select"

function Fixture(handle: Handle) {
  const dialog = createDialog(handle, {
    presentation: "sheet",
    onPresent: () => handle.update(),
  })
  const select = createSelect(handle, {
    presentation: "sheet",
    defaultValue: "all",
    onChange: () => handle.update(),
  })

  return () => {
    const selectPopup = (
      <div class="popup" style={{ width: "100%" }} mix={select.mix.content()}>
        <div mix={select.mix.item("all")}>All time</div>
        <div mix={select.mix.item("week")}>Last 7 days</div>
      </div>
    )
    const dialogPopup = (
      <div
        class="popup"
        style={{ height: "60dvh", width: "100%" }}
        mix={dialog.mix.content()}
      >
        <h2 mix={dialog.mix.title()}>Filters</h2>
        <button aria-label="Date range" mix={select.mix.trigger()}>
          <span mix={select.mix.value()}>{select.value.label}</span>
        </button>
        {select.open ? (
          select.viewport.present ? (
            <div mix={select.mix.viewport()}>{selectPopup}</div>
          ) : (
            selectPopup
          )
        ) : null}
      </div>
    )

    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={dialog.mix.trigger()}>Open filters</button>
        {dialog.open ? (
          dialog.viewport.present ? (
            <div mix={dialog.mix.viewport()}>{dialogPopup}</div>
          ) : (
            dialogPopup
          )
        ) : null}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
