import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "@remix-run/component"

const cities = ["القاهرة", "القدس", "الرباط", "الرياض", "بيروت", "دبي", "عمّان"]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle, {
    inlineComplete: true,
    onChange: () => handle.update(),
  })
  return () => (
    <div dir="rtl">
      <div data-slot="stack">
        <label mix={autocomplete.mix.label()}>المدينة</label>
        <input placeholder="مثلاً: دبي" mix={autocomplete.mix.input()} />
      </div>
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.list()}>
            {cities.map((city) => (
              <div key={city} mix={autocomplete.mix.item({ value: city })}>
                {city}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
