import { getLog } from "../../../shared/remix/log"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { on, type Handle } from "remix/component"

const recent = ["react hooks", "tailwind grid", "web components", "vue v-model"]
function Example(handle: Handle) {
  const log = getLog(handle)
  const autocomplete = createAutocomplete(handle, {
    name: "q",
    submitOnSelect: true,
    onSubmit: (value) => log(`Searched “${value}”`),
  })
  return () => (
    <form
      role="search"
      data-slot="stack"
      mix={on("submit", (event) => event.preventDefault())}
    >
      <input
        type="search"
        aria-label="Search"
        placeholder="Search…"
        mix={autocomplete.input()}
      />
      <div mix={autocomplete.content()}>
        <div mix={autocomplete.empty()}>No results.</div>
        <div mix={autocomplete.list()}>
          {recent.map((search) => (
            <div key={search} mix={autocomplete.item({ value: search })}>
              {search}
            </div>
          ))}
        </div>
      </div>
    </form>
  )
}

export { Example }
