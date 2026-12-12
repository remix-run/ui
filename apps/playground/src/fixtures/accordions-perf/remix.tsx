import { createRoot, type Handle } from "@remix-run/component"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { mountWhenAsked, perfSize } from "tests/fixtures/perf.ts"

const items = Array.from({ length: perfSize(200) }, (_, index) => index)
const found = new URLSearchParams(location.search).has("found")

function Fixture(handle: Handle) {
  const accordion = createAccordion(handle, {
    hiddenUntilFound: found,
    onPresent: () => handle.update(),
  })
  const { root, item, header, trigger, panel } = accordion.mix

  return () => (
    <div
      class="fixture"
      style={{ flexDirection: "column", alignItems: "start" }}
    >
      <button>Before</button>
      <div class="accordion" mix={root()}>
        {items.map((index) => {
          const value = `item-${index}`
          return (
            <div key={index} class="accordion-item" mix={item(value)}>
              <h3 class="accordion-header" mix={header(value)}>
                <button class="accordion-trigger" mix={trigger(value)}>
                  Question {index + 1}
                </button>
              </h3>
              {accordion.panel(value).present ? (
                <div class="accordion-panel" mix={panel(value)}>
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
