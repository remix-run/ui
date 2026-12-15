import { createAsyncOptions } from "@ui-sdk/remix/async-options"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "remix/component"

function searchCities(
  query: string,
  {
    signal,
  }: {
    signal: AbortSignal
  }
) {
  const cities = [
    "Amsterdam",
    "Athens",
    "Barcelona",
    "Berlin",
    "Boston",
    "Brussels",
    "Buenos Aires",
    "Cairo",
    "Chicago",
    "Copenhagen",
    "Dublin",
    "Lisbon",
    "London",
    "Los Angeles",
    "Madrid",
    "Paris",
    "Prague",
    "Rome",
    "Seoul",
    "Tokyo",
  ]
  return new Promise<string[]>((resolve, reject) => {
    const timer = setTimeout(() => {
      const needle = query.trim().toLowerCase()
      resolve(cities.filter((city) => city.toLowerCase().startsWith(needle)))
    }, 300)
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(new DOMException("Aborted", "AbortError"))
    })
  })
}
function Example(handle: Handle) {
  const results = createAsyncOptions(handle, searchCities, { debounce: 200 })

  const autocomplete = createAutocomplete(handle, {
    items: results.state.items,
    status: results.state.status,
    filter: false,
    onValueChange: results.setQuery,
    onLoadMore: results.loadMore,
  })

  return () => {
    autocomplete.setOptions({
      items: results.state.items,
      status: results.state.status,
    })
    const status = autocomplete.status()
    const empty = autocomplete.empty()
    const list = autocomplete.list()
    return (
      <>
        <div data-slot="stack">
          <label mix={autocomplete.label()}>City</label>
          <input placeholder="e.g. Paris" mix={autocomplete.input()} />
        </div>
        <div mix={autocomplete.content()}>
          <div mix={status}>
            {status.state.loading
              ? "Searching…"
              : status.state.count
                ? `${status.state.count} ${status.state.count === 1 ? "city" : "cities"}`
                : ""}
          </div>
          <div mix={empty}>
            {empty.state.empty && !empty.state.loading
              ? `No cities start with “${empty.state.query}”.`
              : null}
          </div>
          <div mix={list}>
            {list.state.items.map((city) => (
              <div key={city} mix={autocomplete.item({ value: city })}>
                {city}
              </div>
            ))}
          </div>
        </div>
      </>
    )
  }
}

export { Example }
