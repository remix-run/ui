import { run } from "@remix-run/component"
import { serializeForm } from "tests/fixtures/select.ts"

async function hydrateFixture(
  root: HTMLElement,
  Fixture: (...args: never[]) => unknown
) {
  const params = new URLSearchParams(location.search)
  const fixture = params.get("fixture") ?? ""
  const request = new URLSearchParams({
    fixture,
    framework: "remix",
    url: location.href,
  })
  const response = await fetch(`/__ssr?${request}`)
  const markup = await response.text()
  if (!response.ok) {
    throw new Error(`Server rendering ${fixture} failed:\n${markup}`)
  }
  root.innerHTML = markup
  const form = root.querySelector("form")
  const errors: string[] = []
  Object.assign(window, {
    __hydrationErrors: errors,
    __serverMarkup: markup,
    __serverHtml: root.innerHTML,
    __serverHTML: root.innerHTML,
    __serverForm: form ? serializeForm(form) : "",
    __visibleBeforeHydration: !!root
      .querySelector<HTMLElement>('[data-slot$="-content"]')
      ?.checkVisibility(),
  })

  function hydrate() {
    const error = console.error
    console.error = (...args: unknown[]) => {
      errors.push(args.map(String).join(" "))
      error(...args)
    }
    const runtime = run({ loadModule: () => Fixture })
    runtime.addEventListener("error", (event) =>
      errors.push(String(event.error))
    )
    return runtime.ready()
  }

  if (params.get("hydrate") === "manual") {
    Object.assign(window, { hydrate })
  } else {
    await hydrate()
  }
}

export { hydrateFixture }
