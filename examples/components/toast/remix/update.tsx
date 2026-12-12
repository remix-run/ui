import { on, type Handle } from "@remix-run/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import { CircleCheck, LoaderCircle } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const toast = createToaster<string>()
  let timer: ReturnType<typeof setInterval> | undefined

  const region = createToastRegion(handle, {
    toaster: toast,
    onChange: () => handle.update(),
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

  return () => (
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
      <section mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {region.region.toasts.map(({ toast: item }) => {
            const { id } = item

            return (
              <li key={id} mix={region.mix.root({ id })}>
                <Icon icon={CircleCheck} data-show="success" />
                <Icon icon={LoaderCircle} data-show="loading" />
                <div mix={region.mix.title({ id })}>{String(item.title)}</div>
              </li>
            )
          })}
        </ol>
      </section>
    </>
  )
}

export { Example }
