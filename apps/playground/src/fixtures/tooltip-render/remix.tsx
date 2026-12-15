import { createRoot, type Handle } from "remix/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"

function Fixture(handle: Handle) {
  const docs = createTooltip(handle, {
    delay: 100,
  })
  const shipping = createTooltip(handle, {
    delay: 100,
  })
  return () => {
    const docsContent = docs.content()
    const shippingTrigger = shipping.trigger({ id: "shipping" })
    const shippingContent = shipping.content()
    return (
      <div class="fixture tooltip-page">
        <button>Before</button>
        <a href="#docs" mix={docs.trigger()}>
          Docs
        </a>
        {docsContent.present ? (
          <div class="tooltip" mix={docsContent}>
            Read the docs
          </div>
        ) : null}
        <button
          class={shippingTrigger.state.open ? "is-open" : "is-closed"}
          mix={shippingTrigger}
        >
          Status{" "}
          <span aria-hidden="true">
            {shippingTrigger.state.open ? "●" : "○"}
          </span>
        </button>
        {shippingContent.present ? (
          <div
            class={shippingContent.state.open ? "tooltip is-open" : "tooltip"}
            mix={shippingContent}
          >
            All systems normal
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
