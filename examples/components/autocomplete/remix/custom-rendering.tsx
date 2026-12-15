import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "remix/component"

const pages = [
  { title: "Installation", section: "Get Started", href: "#installation" },
  { title: "Composition", section: "Concepts", href: "#composition" },
  { title: "Build Your Own", section: "Concepts", href: "#build-your-own" },
  { title: "Styling", section: "Guides", href: "#styling" },
  { title: "API Reference", section: "Reference", href: "#api-reference" },
  { title: "Accessibility", section: "Reference", href: "#accessibility" },
]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle)
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.label()}>Jump to</label>
        <input placeholder="e.g. Styling" mix={autocomplete.input()} />
      </div>
      <div mix={autocomplete.content()}>
        <div mix={autocomplete.empty()}>No sections found.</div>
        <div mix={autocomplete.list()}>
          {pages.map((page) => (
            <a
              href={page.href}
              key={page.href}
              mix={autocomplete.item({
                value: page.title,
                label: page.title,
              })}
            >
              {page.title}
              <span data-slot="hint">{page.section}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  )
}

export { Example }
