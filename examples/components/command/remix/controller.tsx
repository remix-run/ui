import { createCommandController, createCommand } from "@ui-sdk/remix/command"
import { getLog } from "../../../shared/remix/log"
import { on, type Handle } from "remix/component"

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]
const palette = createCommandController()
function Example(handle: Handle) {
  const log = getLog(handle)
  const command = createCommand(handle, {
    controller: palette,
    onAction: (value) => log(`Ran ${value}`),
  })
  return () => {
    const page = command.page()
    const themePage = command.page({ value: "theme" })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              palette.push("theme")
            })}
          >
            Open Themes
          </button>
          <button
            type="button"
            mix={on("click", () => {
              palette.pop()
            })}
          >
            Back
          </button>
          <button
            type="button"
            mix={on("click", () => {
              palette.setValue("dark")
            })}
          >
            Highlight Dark
          </button>
          <button
            type="button"
            mix={on("click", () => {
              palette.setQuery("li")
            })}
          >
            Search “li”
          </button>
          <button
            type="button"
            mix={on("click", () => {
              palette.run()
            })}
          >
            Run Highlighted
          </button>
          <button
            type="button"
            mix={on("click", () => {
              palette.focus()
            })}
          >
            Focus
          </button>
        </div>
        <div mix={command}>
          <input aria-label="Search commands" mix={command.input()} />
          <div mix={command.list()}>
            {page.present ? (
              <div mix={page}>
                <div mix={page.item({ value: "theme", page: "theme" })}>
                  Change theme…
                </div>
              </div>
            ) : null}
            {themePage.present ? (
              <div mix={themePage}>
                {themes.map((theme) => (
                  <div
                    key={theme.value}
                    mix={themePage.item({ value: theme.value })}
                  >
                    {theme.label}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
