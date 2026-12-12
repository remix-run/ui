import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "@remix-run/component"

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
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.mix.label()}>Tag</label>
        <input placeholder="Try “bug”" mix={autocomplete.mix.input()} />
      </div>
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.empty()}>No tags found.</div>
          <div mix={autocomplete.mix.list()}>
            {tags.map((tag) => (
              <div
                key={tag.value}
                mix={autocomplete.mix.item({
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
      ) : null}
    </>
  )
}

export { Example }
