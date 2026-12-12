import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"
import { Icon } from "../../shared/remix/icon"
import { definePrimitive } from "@ui-sdk/core"
import { X } from "lucide"

type SearchFieldOptions = {
  onQueryChange?: (query: string) => void
}

type SearchFieldState = { query: string }

const searchField = definePrimitive({
  name: "search-field",
  options: { onQueryChange: "callback" },
  state: (_options: SearchFieldOptions): SearchFieldState => ({ query: "" }),
  api: (context) => ({
    search(query: string) {
      context.store.set({ query })
      context.options().onQueryChange?.(query)
    },
  }),
  slots: (slot) => ({
    root: slot({ attrs: () => ({ role: "search" }) }),
    input: slot({
      attrs: (state) => ({ type: "search", value: state.query }),
      on: {
        input: (event, { api }) =>
          api.search((event.target as HTMLInputElement).value),
        keydown: (event, { api }) => {
          if (event.key !== "Escape") {
            return
          }
          event.preventDefault()
          api.search("")
        },
      },
    }),
    clear: slot({
      present: (state) => state.query !== "",
      attrs: () => ({ type: "button", "aria-label": "Clear" }),
      press: ({ api }) => api.search(""),
    }),
  }),
})

const fruits = [
  "Apple",
  "Apricot",
  "Banana",
  "Cherry",
  "Grape",
  "Mango",
  "Peach",
  "Pear",
  "Plum",
]

const createSearchField = createPrimitiveFactory(searchField)

function Example(handle: Handle) {
  const search = createSearchField(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div mix={search.mix.root()}>
        <input
          aria-label="Search fruit"
          placeholder="Search fruit…"
          mix={search.mix.input()}
        />
        {search.clear.present && (
          <button mix={search.mix.clear()}>
            <Icon icon={X} />
          </button>
        )}
      </div>
      <p data-slot="hint">
        {fruits
          .filter((fruit) =>
            fruit.toLowerCase().includes(search.state.query.toLowerCase())
          )
          .join(", ") || "No fruit matches."}
      </p>
    </div>
  )
}

export { Example, searchField }
