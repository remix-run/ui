import { on, type Handle } from "@remix-run/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import { useLog } from "../../../shared/remix/log"

function restore() {
  return new Promise((resolve) => setTimeout(resolve, 1500))
}

function Example(handle: Handle) {
  const log = useLog(handle)
  const toast = createToaster<string>({ duration: 6000 })

  const region = createToastRegion(handle, {
    toaster: toast,
    onChange: () => handle.update(),
  })
  handle.signal.addEventListener(
    "abort",
    () => {
      toast.dismiss()
    },
    { once: true }
  )

  return () => (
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
      <section mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {region.region.toasts.map(({ toast: item }) => {
            const { id } = item
            const actionProps = { id: `action-${id}`, toast: id }
            const action = region.action(actionProps)
            return (
              <li key={id} mix={region.mix.root({ id })}>
                <div data-slot="stack">
                  <div mix={region.mix.title({ id })}>{String(item.title)}</div>
                  {item.description != null && (
                    <div mix={region.mix.description({ id })}>
                      {String(item.description)}
                    </div>
                  )}
                </div>
                {item.action && (
                  <button
                    data-variant="solid"
                    mix={region.mix.action(actionProps)}
                  >
                    {action.pending
                      ? "Restoring…"
                      : action.error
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

export { Example }
