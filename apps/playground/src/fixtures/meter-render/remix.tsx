import { createRoot, on, type Handle } from "@remix-run/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Fixture(handle: Handle) {
  const memory = createMeter(handle, {
    value: 40,
    onChange: () => handle.update(),
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <section
        aria-label="Memory"
        class={`gauge ${memory.root.percent >= 80 ? "is-high" : "is-ok"}`}
        mix={memory.mix.root()}
      >
        <span mix={memory.mix.value()}>{memory.value.text} used</span>
        <div class="gauge-track" mix={memory.mix.track()}>
          <div class="gauge-indicator" mix={memory.mix.indicator()} />
        </div>
      </section>
      <button
        mix={on("click", () =>
          memory.instance.setOptions({ id: memory.instance.id, value: 90 })
        )}
      >
        Fill
      </button>
      <button>After</button>
      <output role="status" aria-label="Last action" />
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
