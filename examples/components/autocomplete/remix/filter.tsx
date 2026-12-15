import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "remix/component"

const tags = [
  { value: "feature", label: "feature", keywords: ["enhancement", "request"] },
  { value: "fix", label: "fix", keywords: ["bug", "patch"] },
  { value: "docs", label: "docs", keywords: ["documentation", "readme"] },
  { value: "performance", label: "performance", keywords: ["speed", "slow"] },
  { value: "security", label: "security", keywords: ["vulnerability"] },
  { value: "refactor", label: "refactor", keywords: ["cleanup"] },
]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle, {
    filter: "startsWith",
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.label()}>Tag</label>
        <input placeholder="Try “bug”" mix={autocomplete.input()} />
      </div>
      <div mix={autocomplete.content()}>
        <div mix={autocomplete.empty()}>No tags found.</div>
        <div mix={autocomplete.list()}>
          {tags.map((tag) => (
            <div
              key={tag.value}
              mix={autocomplete.item({
                value: tag.value,
                label: tag.label,
                keywords: tag.keywords,
              })}
            >
              {tag.label}
              <span data-slot="hint">{tag.keywords[0]}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export { Example }
