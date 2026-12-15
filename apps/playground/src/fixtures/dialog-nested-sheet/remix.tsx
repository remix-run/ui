import { createRoot, type Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createSelect } from "@ui-sdk/remix/select"

function Fixture(handle: Handle) {
  const dialog = createDialog(handle, {
    presentation: "sheet",
  })
  const select = createSelect(handle, {
    presentation: "sheet",
    defaultValue: "all",
  })

  return () => {
    const selectContent = select.content()
    const dialogContent = dialog.content()
    const selectPopup = (
      <div class="popup" style={{ width: "100%" }} mix={selectContent}>
        <div mix={select.item("all")}>All time</div>
        <div mix={select.item("week")}>Last 7 days</div>
      </div>
    )
    const selectViewport = select.viewport()
    const selectValue = select.value()
    const dialogPopup = (
      <div
        class="popup"
        style={{ height: "60dvh", width: "100%" }}
        mix={dialogContent}
      >
        <h2 mix={dialog.title()}>Filters</h2>
        <button aria-label="Date range" mix={select.trigger()}>
          <span mix={selectValue}>{selectValue.state.label}</span>
        </button>
        {selectContent.present ? (
          selectViewport.present ? (
            <div mix={selectViewport}>{selectPopup}</div>
          ) : (
            selectPopup
          )
        ) : null}
      </div>
    )

    const dialogViewport = dialog.viewport({ placed: false })
    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={dialog.trigger()}>Open filters</button>
        {dialogContent.present ? (
          dialogViewport.present ? (
            <div mix={dialogViewport}>{dialogPopup}</div>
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
