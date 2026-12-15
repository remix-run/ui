import type { Handle } from "remix/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { createField } from "@ui-sdk/remix/field"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const slider = createSlider(handle, {
    defaultValue: 50,
    onValueCommit: (value, details) =>
      log(`Saved ${value} (${details.reason})`),
  })

  return () => {
    const thumb = slider.thumb({ index: 0 })
    const value = slider.value()
    return (
      <div mix={field}>
        <field.Context>
          <div mix={slider}>
            <div data-slot="row">
              <label mix={field.label()}>Brightness</label>
              <output mix={value}>{value.state.text}</output>
            </div>
            <div mix={slider.control()}>
              <div mix={slider.track()}>
                <div mix={slider.indicator()} />
                <div mix={thumb}>
                  <input mix={thumb.input()} />
                </div>
              </div>
            </div>
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
