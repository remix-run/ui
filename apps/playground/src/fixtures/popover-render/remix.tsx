import { createRoot, type Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"

function Fixture(handle: Handle) {
  const shipping = createPopover(handle)
  return () => {
    const shippingTrigger = shipping.trigger({ id: "shipping" })
    const shippingContent = shipping.content()
    return (
      <div class="fixture">
        <button>Before</button>
        <button
          class={shippingTrigger.state.open ? "is-open" : "is-closed"}
          mix={shippingTrigger}
        >
          Details{" "}
          <span aria-hidden="true">
            {shippingTrigger.state.open ? "▲" : "▼"}
          </span>
        </button>
        {shippingContent.present ? (
          <div class="popup" mix={shippingContent}>
            <h3 mix={shipping.title()}>Shipping</h3>
            <a href="#done" mix={shipping.close()}>
              Done
            </a>
          </div>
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
