import { on, type Handle } from "@remix-run/component"
import { createProgress } from "@ui-sdk/remix/progress"
import { useLog } from "../../../shared/remix/log"

const total = 5

function Example(handle: Handle) {
  const log = useLog(handle)
  let uploaded = 1
  const progress = createProgress(handle, { value: (uploaded / total) * 100 })

  function update(count: number) {
    uploaded = count
    progress.instance.setOptions({
      value: (uploaded / total) * 100,
      id: progress.instance.id,
    })
    handle.update()
  }

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          aria-disabled={uploaded >= total ? "true" : "false"}
          mix={on("click", () => {
            if (uploaded < total) {
              update(uploaded + 1)
              log(`Uploaded ${uploaded} of ${total} photos`)
            }
          })}
        >
          Upload Next
        </button>
        <button
          type="button"
          mix={on("click", () => {
            update(0)
            log("Reset to 0 photos")
          })}
        >
          Reset
        </button>
      </div>
      <div mix={progress.mix.root()}>
        <span mix={progress.mix.label()}>Uploading photos</span>
        <span mix={progress.mix.value()}>{progress.value.text}</span>
        <div mix={progress.mix.track()}>
          <div mix={progress.mix.indicator()} />
        </div>
      </div>
    </div>
  )
}

export { Example }
