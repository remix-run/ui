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
            toast({
              title: "Event has been created",
              description: "Monday, January 3rd at 6:00pm",
            })
          })}
        >
          Show toast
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
