import { on, type Handle } from "@remix-run/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const toast = createToaster<string>({ duration: 10000 })

  const region = createToastRegion(handle, {
    toaster: toast,
    shortcut: "alt+t",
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
          toast("Message sent", {
            action: { label: "Undo", onAction: () => log("Message unsent") },
          })
        })}
      >
        Send Message
      </button>
      <section aria-label="Alerts" mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {region.region.toasts.map(({ toast: item }) => {
            const { id } = item

            return (
              <li key={id} mix={region.mix.root({ id })}>
                <div mix={region.mix.title({ id })}>{String(item.title)}</div>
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
