import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSlider } from "@ui-sdk/remix/slider"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const form = handle.id
  const priceField = createField(handle)
  const price = createSlider(handle, {
    name: "price",
    defaultValue: [200, 800],
    max: 1000,
    step: 10,
  })
  const ratingField = createField(handle)
  const rating = createSlider(handle, {
    name: "rating",
    defaultValue: 3,
    min: 1,
    max: 5,
  })
  const distanceField = createField(handle)
  const distance = createSlider(handle, {
    name: "distance",
    form,
    defaultValue: 25,
    max: 100,
    step: 5,
    format: { style: "unit", unit: "kilometer" },
  })
  return () => {
    const minimumThumb = price.thumb({ index: 0 })
    const maximumThumb = price.thumb({ index: 1 })
    const ratingThumb = rating.thumb({ index: 0 })
    const distanceThumb = distance.thumb({ index: 0 })
    const priceValue = price.value()
    const ratingValue = rating.value()
    const distanceValue = distance.value()
    return (
      <div data-slot="stack">
        <form
          id={form}
          data-slot="stack"
          mix={on("submit", (event) => {
            event.preventDefault()
            const data = [...new FormData(event.currentTarget)].map(
              ([name, value]) => `${name}=${value}`
            )
            log(`Submitted ${data.join(", ")}`)
          })}
        >
          <div mix={priceField}>
            <priceField.Context>
              <div mix={price}>
                <price.FormInput />
                <div data-slot="row">
                  <label mix={priceField.label()}>Price</label>
                  <output mix={priceValue}>{priceValue.state.text}</output>
                </div>
                <div mix={price.control()}>
                  <div mix={price.track()}>
                    <div mix={price.indicator()} />
                    <div mix={minimumThumb}>
                      <input
                        aria-label="Minimum price"
                        mix={minimumThumb.input()}
                      />
                    </div>
                    <div mix={maximumThumb}>
                      <input
                        aria-label="Maximum price"
                        mix={maximumThumb.input()}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </priceField.Context>
          </div>
          <div mix={ratingField}>
            <ratingField.Context>
              <div mix={rating}>
                <rating.FormInput />
                <div data-slot="row">
                  <label mix={ratingField.label()}>Minimum rating</label>
                  <output mix={ratingValue}>{ratingValue.state.text}</output>
                </div>
                <div mix={rating.control()}>
                  <div mix={rating.track()}>
                    <div mix={rating.indicator()} />
                    <div mix={ratingThumb}>
                      <input mix={ratingThumb.input()} />
                    </div>
                  </div>
                </div>
              </div>
            </ratingField.Context>
          </div>
        </form>
        <div mix={distanceField}>
          <distanceField.Context>
            <div mix={distance}>
              <distance.FormInput />
              <div data-slot="row">
                <label mix={distanceField.label()}>Distance</label>
                <output mix={distanceValue}>{distanceValue.state.text}</output>
              </div>
              <div mix={distance.control()}>
                <div mix={distance.track()}>
                  <div mix={distance.indicator()} />
                  <div mix={distanceThumb}>
                    <input mix={distanceThumb.input()} />
                  </div>
                </div>
              </div>
            </div>
          </distanceField.Context>
        </div>
        <div data-slot="row">
          <button type="submit" form={form} data-variant="solid">
            Save
          </button>
          <button type="reset" form={form}>
            Reset
          </button>
        </div>
      </div>
    )
  }
}
export { Example }
