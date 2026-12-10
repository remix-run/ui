import { createRoot } from "@remix-run/component"
import * as accordion from "../src/accordion.ts"
import { mountWhenAsked, perfSize } from "tests/fixtures/perf.ts"

const items = Array.from({ length: perfSize(200) }, (_, index) => index)
const found = new URLSearchParams(location.search).has("found")

function Fixture() {
  return () => (
    <div
      class="fixture"
      style={{ flexDirection: "column", alignItems: "start" }}
    >
      <button>Before</button>
      <accordion.Context hiddenUntilFound={found}>
        <div class="accordion" mix={accordion.root()}>
          {items.map((index) => {
            const value = `item-${index}`
            return (
              <div
                key={index}
                class="accordion-item"
                mix={accordion.item({ value })}
              >
                <h3 class="accordion-header" mix={accordion.header({ value })}>
                  <button
                    class="accordion-trigger"
                    mix={accordion.trigger({ value })}
                  >
                    Question {index + 1}
                  </button>
                </h3>
                <accordion.Present slot="panel" props={{ value }}>
                  <div
                    class="accordion-panel"
                    mix={accordion.panel({ value })}
                  >
                    Answer {index + 1}
                  </div>
                </accordion.Present>
              </div>
            )
          })}
        </div>
      </accordion.Context>
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}

export { mount }
