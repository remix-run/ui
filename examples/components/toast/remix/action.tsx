import { on, type Handle } from "@remix-run/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const toast = createToaster<string>()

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
          toast("Message archived", {
            action: { label: "Undo", onAction: () => log("Message restored") },
            cancel: { label: "Dismiss", onCancel: () => log("Kept archived") },
            onDismiss: ({ reason }) => log(`Closed (${reason})`),
          })
        })}
      >
        Archive Message
      </button>
      <section mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {region.region.toasts.map(({ toast: item }) => {
            const { id } = item

            return (
              <li key={id} mix={region.mix.root({ id })}>
                <div mix={region.mix.title({ id })}>{String(item.title)}</div>
                {item.cancel && (
                  <button
                    mix={region.mix.close({
                      id: `cancel-${id}`,
                      toast: id,
                      action: item.cancel.onCancel,
                    })}
                  >
                    {String(item.cancel.label)}
                  </button>
                )}
                {item.action && (
                  <button
                    data-variant="solid"
                    mix={region.mix.action({ toast: id })}
                  >
                    {String(item.action.label)}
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
