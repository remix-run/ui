import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { definePrimitive, direct } from "@ui-sdk/core"

type FilterListState = { query: string }

const filterList = definePrimitive({
  name: "filter-list",
  state: (): FilterListState => ({ query: "" }),
  api: (context) => ({
    filter: (query: string) => context.store.set({ query }),
  }),
  slots: (slot) => ({
    input: slot({
      attrs: (state) => ({ type: "search", value: state.query }),
      on: {
        input: (event, { api }) =>
          api.filter((event.target as HTMLInputElement).value),
      },
    }),
    list: slot({ attrs: () => ({ role: "list" }) }),
    item: slot<{ value: string }>({
      props: { value: "string" },
      direct: direct(["hidden"]),
      attrs: (state, part) => ({
        role: "listitem",
        hidden: part.key.toLowerCase().includes(state.query.toLowerCase())
          ? undefined
          : "",
      }),
    }),
  }),
})

const countries = [
  "Argentina",
  "Australia",
  "Austria",
  "Belgium",
  "Brazil",
  "Canada",
  "Chile",
  "Denmark",
]

const createFilterList = createPrimitiveFactory(filterList)

function Example(handle: Handle) {
  const filter = createFilterList(handle, { onChange: () => handle.update() })
  return () => (
    <div data-slot="stack">
      <input
        aria-label="Filter countries"
        placeholder="Filter countries…"
        mix={filter.mix.input()}
      />
      <ul mix={filter.mix.list()}>
        {countries.map((country) => (
          <li key={country} mix={filter.mix.item(country)}>
            {country}
          </li>
        ))}
      </ul>
    </div>
  )
}

export { Example }
