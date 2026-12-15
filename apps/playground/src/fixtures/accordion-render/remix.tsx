import { createRoot, type Handle } from "remix/component"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { describeValue } from "tests/fixtures/accordion.ts"

function Fixture(handle: Handle) {
  let action = ""
  const accordion = createAccordion<string>(handle, {
    defaultValue: ["overview"],
    onValueChange(value) {
      action = describeValue(value)
      handle.update()
    },
  })
  const overview = accordion.item("overview")
  const overviewTrigger = overview.trigger()
  overviewTrigger.subscribe(handle, "index")
  return () => {
    const accordionItem = overview
    const accordionTrigger = overviewTrigger
    const accordionPanel = accordionItem.panel()
    const details = accordion.item("details")
    const detailsPanel = details.panel()
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="accordion" mix={accordion.root()}>
          <div
            class={`accordion-item ${accordionItem.state.open ? "is-open" : "is-closed"}`}
            mix={accordionItem}
          >
            <h2 class="accordion-header" mix={accordionItem.header()}>
              <button class="accordion-trigger" mix={accordionTrigger}>
                Overview
                <span aria-hidden="true">
                  {" "}
                  {accordionTrigger.state.open ? "−" : "+"}
                </span>
                <span class="index" hidden>
                  {accordionTrigger.state.index}
                </span>
              </button>
            </h2>
            {accordionPanel.present ? (
              <section class="accordion-panel" mix={accordionPanel}>
                The overview panel.
              </section>
            ) : null}
          </div>
          <div class="accordion-item" mix={details}>
            <h3 class="accordion-header" mix={details.header()}>
              <div class="accordion-trigger" mix={details.trigger()}>
                Details
              </div>
            </h3>
            {detailsPanel.present ? (
              <div class="accordion-panel" mix={detailsPanel}>
                The details panel.
              </div>
            ) : null}
          </div>
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
