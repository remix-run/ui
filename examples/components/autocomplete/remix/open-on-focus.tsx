import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "@remix-run/component"

const recent = ["react hooks", "tailwind grid", "web components", "vue v-model"]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle, {
    openOnFocus: true,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <input
        aria-label="Search"
        placeholder="Search…"
        mix={autocomplete.mix.input()}
      />
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.empty()}>No results.</div>
          <div mix={autocomplete.mix.list()}>
            <div mix={autocomplete.mix.group({ id: "group-1" })}>
              <div
                mix={autocomplete.mix.groupLabel({
                  id: "group-1",
                  group: "group-1",
                })}
              >
                Recent searches
              </div>
              {recent.map((search) => (
                <div
                  key={search}
                  mix={autocomplete.mix.item({
                    group: "group-1",
                    value: search,
                  })}
                >
                  {search}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
