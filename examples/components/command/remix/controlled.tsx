import { useLog } from "../../../shared/remix/log"
import { createCommand } from "@ui-sdk/remix/command"
import { type Handle } from "@remix-run/component"

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]
function Example(handle: Handle) {
  let value: string | null = "dark"
  function setValue(next: typeof value) {
    value = next
    update()
  }
  let query = ""
  function setQuery(next: typeof query) {
    query = next
    update()
  }
  let pages = ["theme"]
  function setPages(next: typeof pages) {
    pages = next
    update()
  }
  const log = useLog(handle)
  const commandOptions = () =>
    ({
      query,
      pages,
      value,
      onValueChange: (next, details) => {
        setValue(next)
        log(`Highlighted ${next ?? "nothing"} (${details.reason})`)
      },
      onQueryChange: (next, details) => {
        setQuery(next)
        log(`Query “${next}” (${details.reason})`)
      },
      onPagesChange: (next, details) => {
        setPages(next)
        log(`Pages [${next.join(", ")}] (${details.reason})`)
      },
      onAction: (next) => log(`Ran ${next}`),
    }) satisfies NonNullable<Parameters<typeof createCommand>[1]>
  const command = createCommand(handle, {
    ...commandOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    command.instance.setOptions({
      ...commandOptions(),
      id: command.instance.id,
    })
    handle.update()
  }
  return () => (
    <div mix={command.mix.root()}>
      <input
        aria-label="Search themes"
        placeholder="Search themes…"
        mix={command.mix.input()}
      />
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
  )
}

export { Example }
