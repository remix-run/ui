import { on, type Handle } from "remix/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"

function Example(handle: Handle) {
  const toast = createToaster<string>()

  const toasts = createToastRegion(handle, {
    toaster: toast,
  })
  handle.signal.addEventListener(
    "abort",
    () => {
      toast.dismiss()
    },
    { once: true }
  )

  return () => {
    const region = toasts.region()
    return (
      <>
        <button
          mix={on("click", () => {
            toast("Invoice sent", {
              description: "Hollis Grant · $240.00",
              action: { label: "View", href: "#" },
            })
          })}
        >
          Send Invoice
        </button>
        <section mix={region}>
          <ol mix={toasts.list()}>
            {region.state.toasts.map(({ toast: item }) => {
              const root = toasts.root({ id: item.id })
              return (
                <li key={item.id} mix={root}>
                  <div data-slot="stack">
                    <div mix={root.title()}>{item.title}</div>
                    {item.description != null && (
                      <div mix={root.description()}>{item.description}</div>
                    )}
                  </div>
                  {item.action && (
                    <a
                      data-variant="solid"
                      mix={root.action()}
                      href={item.action.href}
                    >
                      {item.action.label}
                    </a>
                  )}
                </li>
              )
            })}
          </ol>
        </section>
      </>
    )
  }
}

export { Example }
