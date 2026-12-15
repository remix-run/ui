import { createRoot, type Handle, on } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { perfSize, perfItems } from "tests/fixtures/perf.ts"

const lists = perfItems(perfSize())
const tabs = perfItems(3)
function Row(handle: Handle<{ label: string }>) {
  const group = createTabs(
    { id: handle.id, signal: handle.signal },
    {
      defaultValue: tabs[0].value,
    }
  )
  for (const tab of tabs) {
    group.panel(tab.value).subscribe(handle, "present")
  }
  const { label } = handle.props
  return () => (
    <div class="tabs" mix={group.root()}>
      <div class="tablist" aria-label={label} mix={group.list()}>
        {tabs.map((tab) => (
          <button key={tab.value} class="tab" mix={group.tab(tab.value)}>
            {tab.label}
          </button>
        ))}
        <span class="indicator" mix={group.indicator()} />
      </div>
      {tabs.map((tab) => {
        const panel = group.panel(tab.value)
        return panel.present ? (
          <div key={tab.value} class="panel" mix={panel}>
            {label} {tab.label} content.
          </div>
        ) : null
      })}
    </div>
  )
}

function Fixture(handle: Handle) {
  let mounted = false
  return () => (
    <div
      class="fixture"
      style={{ flexDirection: "column", alignItems: "start" }}
    >
      <button>Before</button>
      <button
        mix={on("click", () => {
          mounted = true
          handle.update()
        })}
      >
        Mount
      </button>
      {mounted &&
        lists.map((list) => <Row key={list.value} label={list.label} />)}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
