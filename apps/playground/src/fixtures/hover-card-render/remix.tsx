import { createRoot, type Handle } from "remix/component"
import { createHoverCard } from "@ui-sdk/remix/hover-card"

function Fixture(handle: Handle) {
  const shipping = createHoverCard(handle, {
    delay: 100,
    closeDelay: 100,
  })
  return () => {
    const shippingTrigger = shipping.trigger({ id: "shipping" })
    const shippingContent = shipping.content()
    return (
      <div class="fixture">
        <button>Before</button>
        <a
          href="#repo"
          class={shippingTrigger.state.open ? "is-open" : "is-closed"}
          mix={shippingTrigger}
        >
          ui-sdk{" "}
          <span aria-hidden="true">
            {shippingTrigger.state.open ? "▲" : "▼"}
          </span>
        </a>
        {shippingContent.present ? (
          <section
            aria-label="Repository"
            class="hover-card"
            mix={shippingContent}
          >
            A headless UI kit.
          </section>
        ) : null}
        <button>After</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
