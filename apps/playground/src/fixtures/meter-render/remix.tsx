import { createRoot, on, type Handle } from "remix/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Fixture(handle: Handle) {
  let value = 40
  const memory = createMeter(handle, { value })
  return () => {
    memory.setOptions({ value })
    const memoryRoot = memory.root()
    const memoryValue = memory.value()
    return (
      <div class="fixture">
        <button>Before</button>
        <section
          aria-label="Memory"
          class={`gauge ${memoryRoot.state.percent >= 80 ? "is-high" : "is-ok"}`}
          mix={memoryRoot}
        >
          <span mix={memoryValue}>{memoryValue.state.text} used</span>
          <div class="gauge-track" mix={memory.track()}>
            <div class="gauge-indicator" mix={memory.indicator()} />
          </div>
        </section>
        <button
          mix={on("click", () => {
            value = 90
            handle.update()
          })}
        >
          Fill
        </button>
        <button>After</button>
        <output role="status" aria-label="Last action" />
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
