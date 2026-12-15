import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "remix/component"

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
  })

  function renderTopic(
    topic: string,
    createItem = (value: string) => autocomplete.item({ value })
  ) {
    const option = createItem(topic)
    const text = option.text({ text: topic })
    return (
      <div key={topic} mix={option}>
        <span mix={text}>
          {text.state.segments.map((segment, index) =>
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

  return () => {
    const list = autocomplete.list()
    return (
      <>
        <input
          type="search"
          aria-label="Search docs"
          placeholder="Search docs…"
          mix={autocomplete.input()}
        />
        <div mix={autocomplete.content()}>
          <div mix={autocomplete.empty()}>No topics found.</div>
          <div mix={list}>
            {list.state.items.map((entry) => {
              if (typeof entry === "string") {
                return renderTopic(entry)
              }
              const group = autocomplete.group({ id: entry.label })
              return (
                <div key={entry.label} mix={group}>
                  <div mix={group.label()}>{entry.label}</div>
                  {entry.items.map((topic) =>
                    renderTopic(topic, (value) => group.item({ value }))
                  )}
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
