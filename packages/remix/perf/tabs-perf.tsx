import { createRoot, type Handle } from "@remix-run/component"
import * as tabs from "../src/tabs.ts"
import { perfItems, perfSize } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())
const controlled = new URLSearchParams(location.search).has("controlled")

function Fixture(handle: Handle) {
  let value = items[0].value

  return () => (
    <div class="fixture">
      <button>Before</button>
      <tabs.Context
        {...(controlled
          ? {
              value,
              onValueChange: (next: string | null) => {
                value = next ?? items[0].value
                handle.update()
              },
            }
          : { defaultValue: items[0].value })}
      >
        <div class="tabs" mix={tabs.root()}>
          <div
            class="tablist"
            aria-label="Pages"
            style={{ flexWrap: "wrap" }}
            mix={tabs.list()}
          >
            {items.map((item) => (
              <button
                key={item.value}
                class="tab"
                mix={tabs.tab({ value: item.value })}
              >
                {item.label}
              </button>
            ))}
          </div>
          {items.map((item) => (
            <tabs.Present key={item.value} slot="panel" props={{ value: item.value }}>
              <div
                class="panel"
                mix={tabs.panel({ value: item.value })}
              >
                {item.label} content.
              </div>
            </tabs.Present>
          ))}
        </div>
      </tabs.Context>
      {controlled ? <p>Showing {value}</p> : null}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
