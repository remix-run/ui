import { createRoot, type Handle } from "@remix-run/component"
import { createDialog } from "@ui-sdk/remix/dialog"

function Fixture(handle: Handle) {
  const shipping = createDialog(handle, { onChange: () => handle.update() })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <button
        class={
          shipping.trigger({ id: "shipping" }).open ? "is-open" : "is-closed"
        }
        mix={shipping.mix.trigger({ id: "shipping" })}
      >
        Shipping{" "}
        <span aria-hidden="true">
          {shipping.trigger({ id: "shipping" }).open ? "▲" : "▼"}
        </span>
      </button>
      {shipping.backdrop.present ? (
        <section class="dialog-backdrop" mix={shipping.mix.backdrop()} />
      ) : null}
      {shipping.content.present ? (
        <div
          class={`dialog ${shipping.content.open ? "is-open" : "is-closed"}`}
          mix={shipping.mix.content()}
        >
          <h3 mix={shipping.mix.title()}>Shipping</h3>
          <div mix={shipping.mix.description()}>Arrives in two days.</div>
          <a href="#done" mix={shipping.mix.close()}>
            Done
          </a>
        </div>
      ) : null}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
