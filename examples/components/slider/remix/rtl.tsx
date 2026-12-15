import type { Handle } from "remix/component"
import { createSlider } from "@ui-sdk/remix/slider"

function Example(handle: Handle) {
  const slider = createSlider(handle, {
    defaultValue: [20, 60],
    locale: "ar-EG",
  })

  return () => {
    const value = slider.value()
    return (
      <div dir="rtl" data-slot="stack">
        <div aria-label="نطاق السعر" mix={slider}>
          <div data-slot="row">
            <span data-slot="label">نطاق السعر</span>
            <output mix={value}>{value.state.text}</output>
          </div>
          <div mix={slider.control()}>
            <div mix={slider.track()}>
              <div mix={slider.indicator()} />
              {["الحد الأدنى", "الحد الأقصى"].map((label, index) => {
                const thumb = slider.thumb({ index })
                return (
                  <div key={label} mix={thumb}>
                    <input aria-label={label} mix={thumb.input()} />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
