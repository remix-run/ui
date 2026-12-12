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
      <div data-slot="row">
        <button
          mix={on("click", () => {
            toast("Link copied", { duration: 1000 })
          })}
        >
          1 Second
        </button>
        <button
          mix={on("click", () => {
            toast("Changes saved")
          })}
        >
          5 Seconds
        </button>
        <button
          mix={on("click", () => {
            toast("Your session expires in 5 minutes", {
              duration: Infinity,
              dismissible: false,
              cancel: { label: "Got It" },
            })
          })}
        >
          Until Dismissed
        </button>
      </div>
      <section mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {region.region.toasts.map(({ toast: item }) => {
            const { id } = item

            return (
              <li key={id} mix={region.mix.root({ id })}>
                <div mix={region.mix.title({ id })}>{String(item.title)}</div>
                {item.cancel && (
                  <button
                    data-variant="solid"
                    mix={region.mix.close({
                      id: `cancel-${id}`,
                      toast: id,
                      action: item.cancel.onCancel,
                    })}
                  >
                    {String(item.cancel.label)}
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
