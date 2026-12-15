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
            toast("Changes saved")
          })}
        >
          Save Changes
        </button>
        <section mix={region}>
          <ol mix={toasts.list()}>
            {region.state.toasts.map(({ toast: item }) => {
              const root = toasts.root({ id: item.id })
              return (
                <li key={item.id} mix={root}>
                  <div mix={root.title()}>{item.title}</div>
                  <div mix={root.progress()} />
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
