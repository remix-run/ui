import { on, type Handle } from "@remix-run/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"

function Example(handle: Handle) {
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
          toast({
            title: "Event has been created",
            description: "Monday, January 3rd at 6:00pm",
          })
        })}
      >
        Show toast
      </button>
      <section mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {region.region.toasts.map(({ toast: item }) => {
            const { id } = item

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
              </li>
            )
          })}
        </ol>
      </section>
    </>
  )
}

export { Example }
