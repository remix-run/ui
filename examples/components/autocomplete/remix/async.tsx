import { useAsyncOptions } from "@ui-sdk/remix/async-options"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "@remix-run/component"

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
  const results = useAsyncOptions(handle, searchCities, { debounce: 200 })
  const autocompleteOptions = () =>
    ({
      items: results.getState().items,
      status: results.getState().status,
      filter: false,
      onValueChange: (value) => results.setQuery(value),
      onLoadMore: results.loadMore,
    }) satisfies NonNullable<Parameters<typeof createAutocomplete>[1]>
  const autocomplete = createAutocomplete(handle, {
    ...autocompleteOptions(),
    onChange: () => handle.update(),
  })
  handle.queueTask(() => {
    const unsubscribe = results.subscribe(() => {
      if (!handle.signal.aborted) {
        autocomplete.instance.setOptions({
          ...autocompleteOptions(),
          id: autocomplete.instance.id,
        })
      }
    })
    handle.signal.addEventListener("abort", unsubscribe, { once: true })
  })

  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.mix.label()}>City</label>
        <input placeholder="e.g. Paris" mix={autocomplete.mix.input()} />
      </div>
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.status()}>
            {autocomplete.status.loading
              ? "Searching…"
              : autocomplete.status.count
                ? `${autocomplete.status.count} ${autocomplete.status.count === 1 ? "city" : "cities"}`
                : ""}
          </div>
          <div mix={autocomplete.mix.empty()}>
            {autocomplete.empty.empty && !autocomplete.empty.loading
              ? `No cities start with “${autocomplete.empty.query}”.`
              : null}
          </div>
          <div mix={autocomplete.mix.list()}>
            {(autocomplete.list.items as string[]).map((city) => (
              <div key={city} mix={autocomplete.mix.item({ value: city })}>
                {city}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
