import { on, type Handle } from "@remix-run/component"

import { fuzzyScore, matchRanges, matchSegments } from "@ui-sdk/core/text-match"
import { createCommandSearch } from "./command-search"

type Mode = "contains" | "startsWith" | "fuzzy"

const commands = [
  "Git push",
  "Git pull",
  "Go to file",
  "Open settings",
  "Settings",
  "Résumé template",
  "Toggle sidebar",
]

function highlight(text: string, query: string, mode: Mode) {
  return matchSegments(text, matchRanges(text, query, mode)).map(
    (segment, index) =>
      segment.match ? <mark key={index}>{segment.text}</mark> : segment.text
  )
}

function matches(text: string, query: string, mode: Mode) {
  if (!query.trim()) {
    return true
  }
  return mode === "fuzzy"
    ? fuzzyScore(text, query) > 0
    : matchRanges(text, query, mode).length > 0
}

function Example(handle: Handle) {
  let mode: Mode = "fuzzy"
  const commandsSearch = createCommandSearch(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <select
          aria-label="Match"
          value={mode}
          mix={on("change", (event) => {
            mode = event.currentTarget.value as Mode
            handle.update()
          })}
        >
          <option value="fuzzy">Fuzzy</option>
          <option value="contains">Contains</option>
          <option value="startsWith">Starts with</option>
        </select>
      </div>
      <div mix={commandsSearch.mix.root()}>
        <input
          aria-label="Search commands"
          placeholder="Search commands…"
          mix={commandsSearch.mix.input()}
        />
        <ul mix={commandsSearch.mix.list()}>
          {commands
            .filter((command) =>
              matches(command, commandsSearch.state.query, mode)
            )
            .map((command) => (
              <li key={command} mix={commandsSearch.mix.command()}>
                <span>
                  {highlight(command, commandsSearch.state.query, mode)}
                </span>
              </li>
            ))}
        </ul>
      </div>
    </div>
  )
}

export { Example }
