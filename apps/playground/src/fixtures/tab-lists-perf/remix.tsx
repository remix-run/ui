import { createRoot, type Handle, on } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { perfSize, perfItems } from "tests/fixtures/perf.ts"

const lists = perfItems(perfSize())
const tabs = perfItems(3)
function Row(handle: Handle<{ label: string }>) {
  const group = createTabs(handle, {
    defaultValue: tabs[0].value,
    onPresent: () => handle.update(),
  })
  const { label } = handle.props
  return () => (
    <div class="tabs" mix={group.mix.root()}>
      <div class="tablist" aria-label={label} mix={group.mix.list()}>
        {tabs.map((tab) => (
          <button key={tab.value} class="tab" mix={group.mix.tab(tab.value)}>
            {tab.label}
          </button>
        ))}
        <span class="indicator" mix={group.mix.indicator()} />
      </div>
      {tabs.map((tab) =>
        group.panel(tab.value).present ? (
          <div key={tab.value} class="panel" mix={group.mix.panel(tab.value)}>
            {label} {tab.label} content.
          </div>
        ) : null
      )}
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
