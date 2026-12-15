import { createAsyncOptions } from "@ui-sdk/remix/async-options"
import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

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
  const movies = createAsyncOptions(handle, searchMoviePages, {
    immediate: true,
  })

  const combobox = createCombobox(handle, {
    items: movies.state.items,
    status: movies.state.status,
    filter: false,
    onQueryChange: movies.setQuery,
    onLoadMore: movies.loadMore,
  })

  return () => {
    combobox.setOptions({
      items: movies.state.items,
      status: movies.state.status,
    })
    const empty = combobox.empty()
    const list = combobox.list()
    const status = combobox.status()
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.label()}>Movie</label>
          <div data-slot="row">
            <input placeholder="Search movies…" mix={combobox.input()} />
            <button aria-label="Show movies" mix={combobox.trigger()}>
              <Icon icon={ChevronDown} />
            </button>
          </div>
        </div>
        <div mix={combobox.content()}>
          <div mix={empty}>
            {empty.state.empty && !empty.state.loading
              ? "No movies found."
              : null}
          </div>
          <div mix={list}>
            {list.state.items.map((item) => {
              const option = combobox.item({
                value: item.value,
                label: item.label,
              })
              return (
                <div key={item.value} mix={option}>
                  {item.label}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
          <div mix={status}>
            {status.state.loading
              ? "Loading more…"
              : movies.state.hasMore
                ? `${status.state.count} loaded`
                : `All ${status.state.count}`}
          </div>
        </div>
      </>
    )
  }
}

export { Example }
