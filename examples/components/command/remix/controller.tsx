import { createCommandController, createCommand } from "@ui-sdk/remix/command"
import { useLog } from "../../../shared/remix/log"
import { on, type Handle } from "@remix-run/component"

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]
const palette = createCommandController()
function Example(handle: Handle) {
  const log = useLog(handle)
  const command = createCommand(handle, {
    controller: palette,
    onAction: (value) => log(`Ran ${value}`),
    onChange: () => handle.update(),
  })
  return () => (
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
      <div mix={command.mix.root()}>
        <input aria-label="Search commands" mix={command.mix.input()} />
        <div mix={command.mix.list()}>
          {command.page().present ? (
            <div mix={command.mix.page()}>
              <div mix={command.mix.item({ value: "theme", page: "theme" })}>
                Change theme…
              </div>
            </div>
          ) : null}
          {command.page({ value: "theme" }).present ? (
            <div mix={command.mix.page({ value: "theme" })}>
              {themes.map((theme) => (
                <div
                  key={theme.value}
                  mix={command.mix.item({ value: theme.value })}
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

export { Example }
