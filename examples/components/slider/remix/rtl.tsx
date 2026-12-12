import type { Handle } from "@remix-run/component"
import { createSlider } from "@ui-sdk/remix/slider"

function Example(handle: Handle) {
  const slider = createSlider(handle, {
    defaultValue: [20, 60],
    locale: "ar-EG",
    onChange: () => handle.update(),
  })

  return () => (
    <div dir="rtl" data-slot="stack">
      <div aria-label="نطاق السعر" mix={slider.mix.root()}>
        <div data-slot="row">
          <span data-slot="label">نطاق السعر</span>
          <output mix={slider.mix.value()}>{slider.value.text}</output>
        </div>
        <div mix={slider.mix.control()}>
          <div mix={slider.mix.track()}>
            <div mix={slider.mix.indicator()} />
            {["الحد الأدنى", "الحد الأقصى"].map((label, index) => {
              const thumb = { index, id: String(index) }
              return (
                <div key={label} mix={slider.mix.thumb(thumb)}>
                  <input
                    aria-label={label}
                    mix={slider.mix.thumbInput(thumb)}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
