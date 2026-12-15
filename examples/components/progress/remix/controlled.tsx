import { on, type Handle } from "remix/component"
import { createProgress } from "@ui-sdk/remix/progress"
import { getLog } from "../../../shared/remix/log"

const total = 5

function Example(handle: Handle) {
  const log = getLog(handle)
  let uploaded = 1
  const progress = createProgress(handle, {
    value: (uploaded / total) * 100,
  })

  function update(count: number) {
    uploaded = count

    handle.update()
  }

  return () => {
    progress.setOptions({ value: (uploaded / total) * 100 })
    const value = progress.value()
    return (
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
        <div mix={progress}>
          <span mix={progress.label()}>Uploading photos</span>
          <span mix={value}>{value.state.text}</span>
          <div mix={progress.track()}>
            <div mix={progress.indicator()} />
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
