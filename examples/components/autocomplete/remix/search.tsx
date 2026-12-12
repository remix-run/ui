import { useLog } from "../../../shared/remix/log"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { on, type Handle } from "@remix-run/component"

const recent = ["react hooks", "tailwind grid", "web components", "vue v-model"]
function Example(handle: Handle) {
  const log = useLog(handle)
  const autocomplete = createAutocomplete(handle, {
    name: "q",
    submitOnSelect: true,
    onSubmit: (value) => log(`Searched “${value}”`),
    onChange: () => handle.update(),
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
        mix={autocomplete.mix.input()}
      />
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.empty()}>No results.</div>
          <div mix={autocomplete.mix.list()}>
            {recent.map((search) => (
              <div key={search} mix={autocomplete.mix.item({ value: search })}>
                {search}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </form>
  )
}

export { Example }
