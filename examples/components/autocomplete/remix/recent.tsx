import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "@remix-run/component"

const recent = ["react hooks", "tailwind grid", "web components", "vue v-model"]
const topics = [
  ...recent,
  "react server components",
  "tailwind colors",
  "vue router",
]
const recentSearches = [
  { type: "group" as const, label: "Recent searches", items: recent },
]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle, {
    items: topics,
    emptyItems: recentSearches,
    openOnFocus: true,
    announcement: (change) =>
      change.type === "results"
        ? `${change.count} ${change.count === 1 ? "topic" : "topics"}`
        : null,
    onChange: () => handle.update(),
  })

  function renderTopic(topic: string, group?: string) {
    const text = { id: topic, text: topic }
    return (
      <div key={topic} mix={autocomplete.mix.item({ value: topic, group })}>
        <span mix={autocomplete.mix.itemText(text)}>
          {autocomplete
            .itemText(text)
            .segments.map((segment, index) =>
              segment.match ? (
                <mark key={index}>{segment.text}</mark>
              ) : (
                segment.text
              )
            )}
        </span>
      </div>
    )
  }

  return () => (
    <>
      <input
        type="search"
        aria-label="Search docs"
        placeholder="Search docs…"
        mix={autocomplete.mix.input()}
      />
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.empty()}>No topics found.</div>
          <div mix={autocomplete.mix.list()}>
            {(
              autocomplete.list.items as (
                string | (typeof recentSearches)[number]
              )[]
            ).map((entry) =>
              typeof entry === "string" ? (
                renderTopic(entry)
              ) : (
                <div
                  key={entry.label}
                  mix={autocomplete.mix.group({ id: entry.label })}
                >
                  <div
                    mix={autocomplete.mix.groupLabel({
                      id: entry.label,
                      group: entry.label,
                    })}
                  >
                    {entry.label}
                  </div>
                  {entry.items.map((topic) => renderTopic(topic, entry.label))}
                </div>
              )
            )}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
