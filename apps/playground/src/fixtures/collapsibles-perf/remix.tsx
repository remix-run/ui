import { createRoot, type Handle } from "@remix-run/component"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { perfSize, mountWhenAsked } from "tests/fixtures/perf.ts"

const items = Array.from({ length: perfSize(200) }, (_, index) => index)
const panel = {
  hiddenUntilFound: new URLSearchParams(location.search).has("found"),
}

function Row(handle: Handle<{ index: number }>) {
  const item = createCollapsible(handle, { onPresent: () => handle.update() })
  const n = handle.props.index + 1
  return () => (
    <div class="collapsible-row" mix={item.mix.root()}>
      <button class="collapsible-trigger" mix={item.mix.trigger()}>
        Folder {n}
      </button>
      {item.panel(panel).present && (
        <div class="collapsible-panel" mix={item.mix.panel(panel)}>
          Files {n}
        </div>
      )}
    </div>
  )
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
