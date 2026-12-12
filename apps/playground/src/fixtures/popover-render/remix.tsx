import { createRoot, type Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"

function Fixture(handle: Handle) {
  const shipping = createPopover(handle, { onChange: () => handle.update() })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <button
        class={
          shipping.trigger({ id: "shipping" }).open ? "is-open" : "is-closed"
        }
        mix={shipping.mix.trigger({ id: "shipping" })}
      >
        Details{" "}
        <span aria-hidden="true">
          {shipping.trigger({ id: "shipping" }).open ? "▲" : "▼"}
        </span>
      </button>
      {shipping.content.present ? (
        <div class="popup" mix={shipping.mix.content()}>
          <h3 mix={shipping.mix.title()}>Shipping</h3>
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
