import { on, type Handle } from "@remix-run/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import {
  CircleCheck,
  Info,
  LoaderCircle,
  OctagonX,
  TriangleAlert,
} from "lucide"
import { Icon } from "../../../shared/remix/icon"

function upload() {
  return new Promise((resolve) => setTimeout(resolve, 2000))
}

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
            toast("Event created")
          })}
        >
          Default
        </button>
        <button
          mix={on("click", () => {
            toast.success("Changes saved")
          })}
        >
          Success
        </button>
        <button
          mix={on("click", () => {
            toast.info("A new version is available")
          })}
        >
          Info
        </button>
        <button
          mix={on("click", () => {
            toast.warning("Storage is almost full")
          })}
        >
          Warning
        </button>
        <button
          mix={on("click", () => {
            toast.error("Couldn't save changes")
          })}
        >
          Error
        </button>
        <button
          mix={on("click", () => {
            toast.promise(upload, {
              loading: "Uploading photos…",
              success: "Photos uploaded",
              error: "Upload failed",
            })
          })}
        >
          Loading
        </button>
      </div>
      <section mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {region.region.toasts.map(({ toast: item }) => {
            const { id } = item

            return (
              <li key={id} mix={region.mix.root({ id })}>
                <Icon icon={CircleCheck} data-show="success" />
                <Icon icon={Info} data-show="info" />
                <Icon icon={TriangleAlert} data-show="warning" />
                <Icon icon={OctagonX} data-show="error" />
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
