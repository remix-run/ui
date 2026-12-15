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
function searchMovies(
  query: string,
  {
    signal,
  }: {
    signal: AbortSignal
  }
) {
  return new Promise<
    {
      value: string
      label: string
    }[]
  >((resolve, reject) => {
    const timer = setTimeout(() => {
      const needle = query.trim().toLowerCase()
      resolve(
        movieTitles
          .filter((title) => title.toLowerCase().includes(needle))
          .map((title) => ({
            value: title.toLowerCase().replace(/\W+/g, "-"),
            label: title,
          }))
      )
    }, 500)
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(signal.reason)
    })
  })
}
function Example(handle: Handle) {
  const movies = createAsyncOptions(handle, searchMovies, {
    debounce: 300,
    query: "the",
    immediate: true,
  })

  const combobox = createCombobox(handle, {
    items: movies.state.items,
    status: movies.state.status,
    defaultQuery: "the",
    filter: false,
    onQueryChange: movies.setQuery,
  })

  return () => {
    combobox.setOptions({
      items: movies.state.items,
      status: movies.state.status,
    })
    const status = combobox.status()
    const empty = combobox.empty()
    const list = combobox.list()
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
          <div mix={status}>
            {status.state.status === "error"
              ? "Couldn't load movies."
              : status.state.loading
                ? "Searching…"
                : `${status.state.count} ${status.state.count === 1 ? "movie" : "movies"}`}
          </div>
          <div mix={empty}>
            {empty.state.empty && !empty.state.loading
              ? `No movies match “${empty.state.query}”.`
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
        </div>
      </>
    )
  }
}

export { Example }
