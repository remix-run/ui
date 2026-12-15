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
        <div data-slot="row">
          <button
            mix={on("click", () => {
              toast("Link copied", { duration: 1000 })
            })}
          >
            1 Second
          </button>
          <button
            mix={on("click", () => {
              toast("Changes saved")
            })}
          >
            5 Seconds
          </button>
          <button
            mix={on("click", () => {
              toast("Your session expires in 5 minutes", {
                duration: Infinity,
                dismissible: false,
                cancel: { label: "Got It" },
              })
            })}
          >
            Until Dismissed
          </button>
        </div>
        <section mix={region}>
          <ol mix={toasts.list()}>
            {region.state.toasts.map(({ toast: item }) => {
              const root = toasts.root({ id: item.id })
              return (
                <li key={item.id} mix={root}>
                  <div mix={root.title()}>{item.title}</div>
                  {item.cancel && (
                    <button
                      data-variant="solid"
                      mix={root.close({
                        id: `cancel-${item.id}`,
                        action: item.cancel.onCancel,
                      })}
                    >
                      {item.cancel.label}
                    </button>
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
