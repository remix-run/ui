import { createRoot, type Handle } from "@remix-run/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"

function Fixture(handle: Handle) {
  const docs = createTooltip(handle, {
    delay: 100,
    onPresent: () => handle.update(),
  })
  const shipping = createTooltip(handle, {
    onChange: () => handle.update(),
    delay: 100,
  })
  return () => (
    <div class="fixture tooltip-page">
      <button>Before</button>
      <a href="#docs" mix={docs.mix.trigger()}>
        Docs
      </a>
      {docs.content.present ? (
        <div class="tooltip" mix={docs.mix.content()}>
          Read the docs
        </div>
      ) : null}
      <button
        class={
          shipping.trigger({ id: "shipping" }).open ? "is-open" : "is-closed"
        }
        mix={shipping.mix.trigger({ id: "shipping" })}
      >
        Status{" "}
        <span aria-hidden="true">
          {shipping.trigger({ id: "shipping" }).open ? "●" : "○"}
        </span>
      </button>
      {shipping.content.present ? (
        <div
          class={shipping.content.open ? "tooltip is-open" : "tooltip"}
          mix={shipping.mix.content()}
        >
          All systems normal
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
