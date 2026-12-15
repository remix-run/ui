import { on, type Handle } from "remix/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import { CircleCheck, LoaderCircle } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const toast = createToaster<string>()
  let timer: ReturnType<typeof setInterval> | undefined

  const toasts = createToastRegion(handle, {
    toaster: toast,
  })
  handle.signal.addEventListener(
    "abort",
    () => {
      clearInterval(timer)
      toast.dismiss()
    },
    { once: true }
  )

  function upload() {
    clearInterval(timer)
    const id = toast.loading("Uploading report.pdf… 0%", { id: "upload" })
    let progress = 0
    timer = setInterval(() => {
      progress += 20
      const done = progress >= 100
      const open = toast.update(
        id,
        done
          ? { title: "Report uploaded", type: "success" }
          : { title: `Uploading report.pdf… ${progress}%` }
      )
      if (!open) {
        log("Upload canceled")
      }
      if (done || !open) {
        clearInterval(timer)
      }
    }, 700)
  }

  return () => {
    const region = toasts.region()
    return (
      <>
        <div data-slot="row">
          <button
            mix={on("click", () => {
              upload()
            })}
          >
            Upload Report
          </button>
          <button
            mix={on("click", () => {
              toast.dismiss("upload")
            })}
          >
            Cancel Upload
          </button>
          <button
            mix={on("click", () => {
              toast.dismiss()
            })}
          >
            Dismiss All
          </button>
        </div>
        <section mix={region}>
          <ol mix={toasts.list()}>
            {region.state.toasts.map(({ toast: item }) => {
              const root = toasts.root({ id: item.id })
              return (
                <li key={item.id} mix={root}>
                  <Icon icon={CircleCheck} data-show="success" />
                  <Icon icon={LoaderCircle} data-show="loading" />
                  <div mix={root.title()}>{item.title}</div>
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
