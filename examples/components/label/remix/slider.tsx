import type { Handle } from "remix/component"
import { createLabel } from "@ui-sdk/remix/label"
import { createSlider } from "@ui-sdk/remix/slider"

function Example(handle: Handle) {
  const label = createLabel(handle)
  const volume = createSlider(handle, {
    defaultValue: 75,
  })

  return () => {
    const thumb = volume.thumb({ index: 0 })
    const value = volume.value()
    return (
      <div id="volume" mix={volume}>
        <div data-slot="row">
          <label for="volume" mix={label}>
            Volume
          </label>
          <output mix={value}>{value.state.text}</output>
        </div>
        <div mix={volume.control()}>
          <div mix={volume.track()}>
            <div mix={volume.indicator()} />
            <div mix={thumb}>
              <input mix={thumb.input()} />
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
