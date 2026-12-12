import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "@remix-run/component"

const pages = [
  { title: "Installation", section: "Get Started", href: "#installation" },
  { title: "Composition", section: "Concepts", href: "#composition" },
  { title: "Build Your Own", section: "Concepts", href: "#build-your-own" },
  { title: "Styling", section: "Guides", href: "#styling" },
  { title: "API Reference", section: "Reference", href: "#api-reference" },
  { title: "Accessibility", section: "Reference", href: "#accessibility" },
]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.mix.label()}>Jump to</label>
        <input placeholder="e.g. Styling" mix={autocomplete.mix.input()} />
      </div>
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.empty()}>No sections found.</div>
          <div mix={autocomplete.mix.list()}>
            {pages.map((page) => (
              <a
                href={page.href}
                key={page.href}
                mix={autocomplete.mix.item({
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
      ) : null}
    </>
  )
}

export { Example }
