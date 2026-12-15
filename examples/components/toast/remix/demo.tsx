import { on, type Handle } from "remix/component"
import { createToaster, createToastRegion } from "@ui-sdk/remix/toast"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const toaster = createToaster<string>()
  handle.signal.addEventListener("abort", () => toaster.dismiss(), {
    once: true,
  })
  const toasts = createToastRegion(handle, {
    toaster,
  })

  return () => {
    const region = toasts.region()
    return (
      <>
        <button
          mix={on("click", () => {
            toaster("Event created", {
              description: "Friday, June 12 at 10:00 AM",
              action: { label: "Undo", onAction: () => log("Event removed") },
            })
          })}
        >
          Create Event
        </button>
        <section mix={region}>
          <ol mix={toasts.list()}>
            {region.state.toasts.map(({ toast }) => {
              const root = toasts.root({ id: toast.id })
              return (
                <li key={toast.id} mix={root}>
                  <div data-slot="stack">
                    <div mix={root.title()}>{toast.title}</div>
                    <div mix={root.description()}>{toast.description}</div>
                  </div>
                  <button data-variant="solid" mix={root.action()}>
                    {toast.action?.label}
                  </button>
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
