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
      <div dir="rtl">
        <button
          mix={on("click", () => {
            toast("تم إنشاء الحدث", {
              description: "الأحد 3 ديسمبر الساعة 9:00 صباحًا",
            })
          })}
        >
          إظهار الإشعار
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
      </div>
    )
  }
}

export { Example }
