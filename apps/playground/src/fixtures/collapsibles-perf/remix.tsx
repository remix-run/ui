import { createRoot, type Handle } from "remix/component"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { perfSize, mountWhenAsked } from "tests/fixtures/perf.ts"

const items = Array.from({ length: perfSize(200) }, (_, index) => index)
const panel = {
  hiddenUntilFound: new URLSearchParams(location.search).has("found"),
}

function Row(handle: Handle<{ index: number }>) {
  const item = createCollapsible(handle)
  const n = handle.props.index + 1
  return () => {
    const itemPanel = item.panel(panel)
    return (
      <div class="collapsible-row" mix={item.root()}>
        <button class="collapsible-trigger" mix={item.trigger()}>
          Folder {n}
        </button>
        {itemPanel.present && (
          <div class="collapsible-panel" mix={itemPanel}>
            Files {n}
          </div>
        )}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  return () => (
    <div
      class="fixture"
      style={{ flexDirection: "column", alignItems: "start" }}
    >
      <button>Before</button>
      {items.map((index) => (
        <Row key={index} index={index} />
      ))}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}

export { mount }
