import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSlider } from "@ui-sdk/remix/slider"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const form = handle.id
  const priceField = createField(handle)
  const price = createSlider(handle, {
    name: "price",
    defaultValue: [200, 800],
    max: 1000,
    step: 10,
    onChange: () => handle.update(),
  })
  const ratingField = createField(handle)
  const rating = createSlider(handle, {
    name: "rating",
    defaultValue: 3,
    min: 1,
    max: 5,
    onChange: () => handle.update(),
  })
  const distanceField = createField(handle)
  const distance = createSlider(handle, {
    name: "distance",
    form,
    defaultValue: 25,
    max: 100,
    step: 5,
    format: { style: "unit", unit: "kilometer" },
    onChange: () => handle.update(),
  })
  return () => (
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
        <div mix={priceField.mix.root()}>
          <div mix={[priceField.mix.control(), price.mix.root()]}>
            <input mix={price.mix.input()} />
            <div data-slot="row">
              <label mix={priceField.mix.label()}>Price</label>
              <output mix={price.mix.value()}>{price.value.text}</output>
            </div>
            <div mix={price.mix.control()}>
              <div mix={price.mix.track()}>
                <div mix={price.mix.indicator()} />
                <div mix={price.mix.thumb({ index: 0, id: "0" })}>
                  <input
                    aria-label="Minimum price"
                    mix={price.mix.thumbInput({ index: 0, id: "0" })}
                  />
                </div>
                <div mix={price.mix.thumb({ index: 1, id: "1" })}>
                  <input
                    aria-label="Maximum price"
                    mix={price.mix.thumbInput({ index: 1, id: "1" })}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div mix={ratingField.mix.root()}>
          <div mix={rating.mix.root()}>
            <input mix={rating.mix.input()} />
            <div data-slot="row">
              <label mix={ratingField.mix.label()}>Minimum rating</label>
              <output mix={rating.mix.value()}>{rating.value.text}</output>
            </div>
            <div mix={rating.mix.control()}>
              <div mix={rating.mix.track()}>
                <div mix={rating.mix.indicator()} />
                <div mix={rating.mix.thumb({ index: 0, id: "0" })}>
                  <input
                    mix={[
                      ratingField.mix.control(),
                      rating.mix.thumbInput({ index: 0, id: "0" }),
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
      <div mix={distanceField.mix.root()}>
        <div mix={distance.mix.root()}>
          <input mix={distance.mix.input()} />
          <div data-slot="row">
            <label mix={distanceField.mix.label()}>Distance</label>
            <output mix={distance.mix.value()}>{distance.value.text}</output>
          </div>
          <div mix={distance.mix.control()}>
            <div mix={distance.mix.track()}>
              <div mix={distance.mix.indicator()} />
              <div mix={distance.mix.thumb({ index: 0, id: "0" })}>
                <input
                  mix={[
                    distanceField.mix.control(),
                    distance.mix.thumbInput({ index: 0, id: "0" }),
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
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
export { Example }
