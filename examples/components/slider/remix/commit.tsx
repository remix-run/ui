import type { Handle } from "@remix-run/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { createField } from "@ui-sdk/remix/field"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const slider = createSlider(handle, {
    defaultValue: 50,
    onValueCommit: (value, details) =>
      log(`Saved ${value} (${details.reason})`),
    onChange: () => handle.update(),
  })
  const thumb = { index: 0, id: "0" }

  return () => (
    <div mix={field.mix.root()}>
      <div mix={slider.mix.root()}>
        <div data-slot="row">
          <label mix={field.mix.label()}>Brightness</label>
          <output mix={slider.mix.value()}>{slider.value.text}</output>
        </div>
        <div mix={slider.mix.control()}>
          <div mix={slider.mix.track()}>
            <div mix={slider.mix.indicator()} />
            <div mix={slider.mix.thumb(thumb)}>
              <input
                mix={[field.mix.control(), slider.mix.thumbInput(thumb)]}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
