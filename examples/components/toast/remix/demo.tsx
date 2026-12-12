import { on, type Handle } from "@remix-run/component"
import { createToaster, createToastRegion } from "@ui-sdk/remix/toast"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const toaster = createToaster<string>()
  handle.signal.addEventListener("abort", () => toaster.dismiss(), {
    once: true,
  })
  const region = createToastRegion(handle, {
    toaster,
    onChange: () => handle.update(),
  })

  return () => (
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
      <section mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {region.region.toasts.map(({ toast }) => (
            <li key={toast.id} mix={region.mix.root({ id: toast.id })}>
              <div data-slot="stack">
                <div mix={region.mix.title({ id: toast.id })}>
                  {String(toast.title)}
                </div>
                <div mix={region.mix.description({ id: toast.id })}>
                  {String(toast.description)}
                </div>
              </div>
              <button
                data-variant="solid"
                mix={region.mix.action({ toast: toast.id })}
              >
                {String(toast.action?.label ?? "")}
              </button>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

export { Example }
