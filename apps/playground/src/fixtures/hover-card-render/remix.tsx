import { createRoot, type Handle } from "@remix-run/component"
import { createHoverCard } from "@ui-sdk/remix/hover-card"

function Fixture(handle: Handle) {
  const shipping = createHoverCard(handle, {
    onChange: () => handle.update(),
    delay: 100,
    closeDelay: 100,
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <a
        href="#repo"
        class={
          shipping.trigger({ id: "shipping" }).open ? "is-open" : "is-closed"
        }
        mix={shipping.mix.trigger({ id: "shipping" })}
      >
        ui-sdk{" "}
        <span aria-hidden="true">
          {shipping.trigger({ id: "shipping" }).open ? "▲" : "▼"}
        </span>
      </a>
      {shipping.content.present ? (
        <section
          aria-label="Repository"
          class="hover-card"
          mix={shipping.mix.content()}
        >
          A headless UI kit.
        </section>
      ) : null}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
