import { getLog } from "../../../shared/remix/log"
import { createCommand } from "@ui-sdk/remix/command"
import { type Handle } from "remix/component"

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]
function Example(handle: Handle) {
  let value: string | null = "dark"
  let query = ""
  let pages = ["theme"]
  const log = getLog(handle)

  const command = createCommand(handle, {
    query,
    pages,
    value,
    onValueChange: (next, details) => {
      value = next
      handle.update()
      log(`Highlighted ${next ?? "nothing"} (${details.reason})`)
    },
    onQueryChange: (next, details) => {
      query = next
      handle.update()
      log(`Query “${next}” (${details.reason})`)
    },
    onPagesChange: (next, details) => {
      pages = next
      handle.update()
      log(`Pages [${next.join(", ")}] (${details.reason})`)
    },
    onAction: (next) => log(`Ran ${next}`),
  })
  return () => {
    command.setOptions({ query, pages, value })
    const page = command.page()
    const themePage = command.page({ value: "theme" })
    return (
      <div mix={command}>
        <input
          aria-label="Search themes"
          placeholder="Search themes…"
          mix={command.input()}
        />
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
    )
  }
}

export { Example }
