import { useAsyncOptions } from "@ui-sdk/remix/async-options"
import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const movieTitles = [
  "The Shawshank Redemption",
  "The Godfather",
  "The Dark Knight",
  "Pulp Fiction",
  "Schindler's List",
  "The Lord of the Rings",
  "Fight Club",
  "Forrest Gump",
  "Inception",
  "The Matrix",
  "Goodfellas",
  "Interstellar",
  "Parasite",
  "Spirited Away",
  "Whiplash",
  "The Prestige",
  "The Departed",
  "Gladiator",
  "Alien",
  "Casablanca",
  "Amélie",
  "Arrival",
]
function searchMoviePages(
  query: string,
  {
    signal,
    page,
  }: {
    signal: AbortSignal
    page: number
  }
) {
  return new Promise<{
    items: {
      value: string
      label: string
    }[]
    hasMore: boolean
  }>((resolve, reject) => {
    const timer = setTimeout(() => {
      const needle = query.trim().toLowerCase()
      const found = movieTitles
        .filter((title) => title.toLowerCase().includes(needle))
        .map((title) => ({
          value: title.toLowerCase().replace(/\W+/g, "-"),
          label: title,
        }))
      resolve({
        items: found.slice(page * 5, page * 5 + 5),
        hasMore: found.length > page * 5 + 5,
      })
    }, 500)
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(signal.reason)
    })
  })
}
function Example(handle: Handle) {
  const movies = useAsyncOptions(handle, searchMoviePages, { immediate: true })
  const comboboxOptions = () =>
    ({
      items: movies.getState().items,
      status: movies.getState().status,
      filter: false,
      onQueryChange: (query) => movies.setQuery(query),
      onLoadMore: movies.loadMore,
    }) satisfies NonNullable<Parameters<typeof createCombobox>[1]>
  const combobox = createCombobox(handle, {
    ...comboboxOptions(),
    onChange: () => handle.update(),
  })
  handle.queueTask(() => {
    const unsubscribe = movies.subscribe(() => {
      if (!handle.signal.aborted) {
        combobox.instance.setOptions({
          ...comboboxOptions(),
          id: combobox.instance.id,
        })
      }
    })
    handle.signal.addEventListener("abort", unsubscribe, { once: true })
  })

  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Movie</label>
        <div data-slot="row">
          <input placeholder="Search movies…" mix={combobox.mix.input()} />
          <button aria-label="Show movies" mix={combobox.mix.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      {combobox.content().present ? (
        <div mix={combobox.mix.content()}>
          <div mix={combobox.mix.empty()}>
            {combobox.empty.empty && !combobox.empty.loading
              ? "No movies found."
              : null}
          </div>
          <div mix={combobox.mix.list()}>
            {(
              combobox.list.items as {
                value: string
                label: string
                disabled?: boolean
              }[]
            ).map((item) => (
              <div
                key={item.value}
                mix={combobox.mix.item({
                  value: item.value,
                  label: item.label,
                  disabled: item.disabled,
                })}
              >
                {item.label}
                {combobox.itemIndicator({
                  item: combobox.api.internal.keyOf(item.value),
                }).present ? (
                  <span
                    mix={combobox.mix.itemIndicator({
                      item: combobox.api.internal.keyOf(item.value),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
          <div mix={combobox.mix.status()}>
            {combobox.status.loading
              ? "Loading more…"
              : movies.getState().hasMore
                ? `${combobox.status.count} loaded`
                : `All ${combobox.status.count}`}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
