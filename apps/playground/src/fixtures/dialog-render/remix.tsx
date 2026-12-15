import { createRoot, type Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"

function Fixture(handle: Handle) {
  const shipping = createDialog(handle)
  return () => {
    const shippingTrigger = shipping.trigger({ id: "shipping" })
    const shippingBackdrop = shipping.backdrop()
    const shippingContent = shipping.content()
    return (
      <div class="fixture">
        <button>Before</button>
        <button
          class={shippingTrigger.state.open ? "is-open" : "is-closed"}
          mix={shippingTrigger}
        >
          Shipping{" "}
          <span aria-hidden="true">
            {shippingTrigger.state.open ? "▲" : "▼"}
          </span>
        </button>
        {shippingBackdrop.present ? (
          <section class="dialog-backdrop" mix={shippingBackdrop} />
        ) : null}
        {shippingContent.present ? (
          <div
            class={`dialog ${shippingContent.state.open ? "is-open" : "is-closed"}`}
            mix={shippingContent}
          >
            <h3 mix={shipping.title()}>Shipping</h3>
            <div mix={shipping.description()}>Arrives in two days.</div>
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
