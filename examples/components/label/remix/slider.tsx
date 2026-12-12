import type { Handle } from "@remix-run/component"
import { label } from "@ui-sdk/remix/label"
import { createSlider } from "@ui-sdk/remix/slider"

function Example(handle: Handle) {
  const volume = createSlider(handle, {
    defaultValue: 75,
    onChange: () => handle.update(),
  })
  const thumb = { index: 0, id: "0" }

  return () => (
    <div id="volume" mix={volume.mix.root()}>
      <div data-slot="row">
        <label for="volume" mix={label()}>
          Volume
        </label>
        <output mix={volume.mix.value()}>{volume.value.text}</output>
      </div>
      <div mix={volume.mix.control()}>
        <div mix={volume.mix.track()}>
          <div mix={volume.mix.indicator()} />
          <div mix={volume.mix.thumb(thumb)}>
            <input mix={volume.mix.thumbInput(thumb)} />
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
