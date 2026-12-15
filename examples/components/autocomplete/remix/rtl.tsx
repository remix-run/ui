import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "remix/component"

const cities = ["القاهرة", "القدس", "الرباط", "الرياض", "بيروت", "دبي", "عمّان"]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle, {
    inlineComplete: true,
  })
  return () => (
    <div dir="rtl">
      <div data-slot="stack">
        <label mix={autocomplete.label()}>المدينة</label>
        <input placeholder="مثلاً: دبي" mix={autocomplete.input()} />
      </div>
      <div mix={autocomplete.content()}>
        <div mix={autocomplete.list()}>
          {cities.map((city) => (
            <div key={city} mix={autocomplete.item({ value: city })}>
              {city}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export { Example }
