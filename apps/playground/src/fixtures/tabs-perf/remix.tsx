import { createRoot, type Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { perfItems, perfSize } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())
const controlled = new URLSearchParams(location.search).has("controlled")

type Tabs = ReturnType<typeof createTabs>

function TabPanels(handle: Handle<{ tabs: Tabs }>) {
  const { tabs } = handle.props
  tabs.subscribe(handle)

  return () => {
    const panels = []
    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      const panel = tabs.panel(item.value)
      if (panel.present) {
        panels.push(
          <div key={item.value} class="panel" mix={panel}>
            {item.label} content.
          </div>
        )
      }
    }
    return panels
  }
}

function Fixture(handle: Handle) {
  let value = items[0].value
  const tabs = controlled
    ? createTabs(handle, {
        value,
        onValueChange(next) {
          value = next ?? items[0].value
          handle.update()
        },
      })
    : createTabs(
        { id: handle.id, signal: handle.signal },
        { defaultValue: value }
      )
  const { root, list, tab } = tabs

  return () => {
    if (controlled) {
      tabs.setOptions({ value })
    }
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="tabs" mix={root()}>
          <div
            class="tablist"
            aria-label="Pages"
            style={{ flexWrap: "wrap" }}
            mix={list()}
          >
            {items.map((item) => (
              <button key={item.value} class="tab" mix={tab(item.value)}>
                {item.label}
              </button>
            ))}
          </div>
          <TabPanels tabs={tabs} />
        </div>
        {controlled ? <p>Showing {tabs.state.value}</p> : null}
        <button>After</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
