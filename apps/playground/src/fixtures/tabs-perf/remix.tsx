import { createRoot, type Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { perfItems, perfSize } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())
const controlled = new URLSearchParams(location.search).has("controlled")

type Tabs = ReturnType<typeof createTabs>

function TabPanels(handle: Handle<{ tabs: Tabs }>) {
  handle.props.tabs.on(handle, { present: () => handle.update() })

  return () => {
    const { tabs } = handle.props
    const panels = []
    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      if (tabs.panel(item.value).present) {
        panels.push(
          <div key={item.value} class="panel" mix={tabs.mix.panel(item.value)}>
            {item.label} content.
          </div>
        )
      }
    }
    return panels
  }
}

function Fixture(handle: Handle) {
  function onValueChange(next: string | null) {
    tabs.instance.setOptions({
      id: tabs.instance.id,
      value: next ?? items[0].value,
      onValueChange,
    })
    handle.update()
  }

  const tabs = createTabs(
    handle,
    controlled
      ? { value: items[0].value, onValueChange }
      : { defaultValue: items[0].value }
  )
  const { root, list, tab } = tabs.mix

  return () => (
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
