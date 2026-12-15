import { createRoot, type Handle } from "remix/component"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { mountWhenAsked, perfSize } from "tests/fixtures/perf.ts"

const items = Array.from({ length: perfSize(200) }, (_, index) => index)
const found = new URLSearchParams(location.search).has("found")

function Fixture(handle: Handle) {
  const accordion = createAccordion(handle, {
    hiddenUntilFound: found,
  })
  const { root, item } = accordion

  return () => (
    <div
      class="fixture"
      style={{ flexDirection: "column", alignItems: "start" }}
    >
      <button>Before</button>
      <div class="accordion" mix={root()}>
        {items.map((index) => {
          const entry = item(`item-${index}`)
          const panel = entry.panel()
          return (
            <div key={index} class="accordion-item" mix={entry}>
              <h3 class="accordion-header" mix={entry.header()}>
                <button class="accordion-trigger" mix={entry.trigger()}>
                  Question {index + 1}
                </button>
              </h3>
              {panel.present ? (
                <div class="accordion-panel" mix={panel}>
                  Answer {index + 1}
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}

export { mount }
