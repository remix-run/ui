import { createMixin, createRoot } from "@remix-run/component"
import * as menu from "../src/menu.ts"
import { countRender, perfItems, perfSize } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())

// Counts every render or mixin-update of this host element (strictly matching React's render count).
const trackRender = createMixin<HTMLElement, [kind: string]>((handle) => {
  return (kind) => {
    countRender(kind)
    return handle.element
  }
})

function Fixture() {
  return () => (
    <div class="fixture">
      <button>Before</button>
      <menu.Context>
        <button mix={menu.trigger()}>File</button>
        <menu.Present slot="content">
          <div
            class="popup"
            style={{ maxHeight: 320, overflow: "auto" }}
            mix={menu.content()}
          >
            {items.map((item, index) =>
              index % 2 ? (
                <div
                  key={item.value}
                  class="item"
                  mix={menu.item({ value: item.value })}
                >
                  <menu.State slot="item" props={{ value: item.value }}>
                    {(state) => {
                      countRender("watched")
                      return (
                        <>
                          {state.highlighted ? "→ " : ""}
                          {item.label}
                        </>
                      )
                    }}
                  </menu.State>
                </div>
              ) : (
                <div
                  key={item.value}
                  class="item"
                  mix={[menu.item({ value: item.value }), trackRender("plain")]}
                >
                  {item.label}
                </div>
              )
            )}
            <div
              class="item"
              mix={[menu.checkboxItem({ value: "wrap" }), trackRender("checkbox")]}
            >
              <menu.Present
                slot={"item-indicator" as never}
                props={{ item: "checkbox-item", itemKey: "wrap" } as never}
              >
                <span mix={menu.itemIndicator({ item: "checkbox-item", itemKey: "wrap" })}>
                  ✓
                </span>
              </menu.Present>
              Wrap lines
            </div>
          </div>
        </menu.Present>
      </menu.Context>
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
