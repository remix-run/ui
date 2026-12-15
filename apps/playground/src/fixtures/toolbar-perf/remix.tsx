import { createRoot, type Handle } from "remix/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { perfSize, mountWhenAsked, perfItems } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())

function Fixture(handle: Handle) {
  const toolbar = createToolbar({ id: handle.id, signal: handle.signal })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div
        class="toolbar"
        aria-label="Formatting"
        style={{ flexWrap: "wrap" }}
        mix={toolbar.root()}
      >
        {items.map((item) => (
          <button key={item.value} mix={toolbar.button()}>
            {item.label}
          </button>
        ))}
      </div>
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}

export { mount }
