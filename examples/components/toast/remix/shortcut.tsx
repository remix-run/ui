import { on, type Handle } from "remix/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const toast = createToaster<string>({ duration: 10000 })

  const toasts = createToastRegion(handle, {
    toaster: toast,
    shortcut: "alt+t",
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
            toast("Message sent", {
              action: { label: "Undo", onAction: () => log("Message unsent") },
            })
          })}
        >
          Send Message
        </button>
        <section aria-label="Alerts" mix={region}>
          <ol mix={toasts.list()}>
            {region.state.toasts.map(({ toast: item }) => {
              const root = toasts.root({ id: item.id })
              return (
                <li key={item.id} mix={root}>
                  <div mix={root.title()}>{item.title}</div>
                  {item.action && (
                    <button data-variant="solid" mix={root.action()}>
                      {item.action.label}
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
