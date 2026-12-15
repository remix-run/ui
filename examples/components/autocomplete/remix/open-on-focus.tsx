import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "remix/component"

const recent = ["react hooks", "tailwind grid", "web components", "vue v-model"]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle, {
    openOnFocus: true,
  })
  return () => {
    const group = autocomplete.group({ id: "group-1" })
    return (
      <>
        <input
          aria-label="Search"
          placeholder="Search…"
          mix={autocomplete.input()}
        />
        <div mix={autocomplete.content()}>
          <div mix={autocomplete.empty()}>No results.</div>
          <div mix={autocomplete.list()}>
            <div mix={group}>
              <div mix={group.label()}>Recent searches</div>
              {recent.map((search) => (
                <div
                  key={search}
                  mix={group.item({
                    value: search,
                  })}
                >
                  {search}
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    )
  }
}

export { Example }
