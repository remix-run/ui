import { createRoot, type Handle } from "@remix-run/component"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { describeValue } from "tests/fixtures/accordion.ts"

function Fixture(handle: Handle) {
  let action = ""
  const accordion = createAccordion(handle, {
    defaultValue: ["overview"],
    onChange: () => handle.update(),
    onValueChange(value) {
      action = describeValue(value)
    },
  })
  let index = accordion.trigger("overview").index
  const stop = accordion.instance.subscribe(() => {
    const next = accordion.trigger("overview").index
    if (next !== index) {
      index = next
      handle.update()
    }
  })
  handle.signal.addEventListener("abort", stop, { once: true })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="accordion" mix={accordion.mix.root()}>
        <div
          class={`accordion-item ${accordion.item("overview").open ? "is-open" : "is-closed"}`}
          mix={accordion.mix.item("overview")}
        >
          <h2 class="accordion-header" mix={accordion.mix.header("overview")}>
            <button
              class="accordion-trigger"
              mix={accordion.mix.trigger("overview")}
            >
              Overview
              <span aria-hidden="true">
                {" "}
                {accordion.trigger("overview").open ? "−" : "+"}
              </span>
              <span class="index" hidden>
                {index}
              </span>
            </button>
          </h2>
          {accordion.panel("overview").present ? (
            <section
              class="accordion-panel"
              mix={accordion.mix.panel("overview")}
            >
              The overview panel.
            </section>
          ) : null}
        </div>
        <div class="accordion-item" mix={accordion.mix.item("details")}>
          <h3 class="accordion-header" mix={accordion.mix.header("details")}>
            <div
              class="accordion-trigger"
              mix={accordion.mix.trigger("details")}
            >
              Details
            </div>
          </h3>
          {accordion.panel("details").present ? (
            <div class="accordion-panel" mix={accordion.mix.panel("details")}>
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
