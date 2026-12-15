import { on, type Handle } from "remix/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import { getLog } from "../../../shared/remix/log"

function restore() {
  return new Promise((resolve) => setTimeout(resolve, 1500))
}

function Example(handle: Handle) {
  const log = getLog(handle)
  const toast = createToaster<string>({ duration: 6000 })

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
            toast("File deleted", {
              description: "Q3 report.pdf",
              action: {
                label: "Undo",
                onAction: async () => {
                  await restore()
                  log("Q3 report.pdf restored")
                },
              },
            })
          })}
        >
          Delete File
        </button>
        <section mix={region}>
          <ol mix={toasts.list()}>
            {region.state.toasts.map(({ toast: item }) => {
              const root = toasts.root({ id: item.id })
              const action = root.action({ id: `action-${item.id}` })
              return (
                <li key={item.id} mix={root}>
                  <div data-slot="stack">
                    <div mix={root.title()}>{item.title}</div>
                    {item.description != null && (
                      <div mix={root.description()}>{item.description}</div>
                    )}
                  </div>
                  {item.action && (
                    <button data-variant="solid" mix={action}>
                      {action.state.pending
                        ? "Restoring…"
                        : action.state.error
                          ? "Retry"
                          : "Undo"}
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
