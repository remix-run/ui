import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { definePrimitive } from "@ui-sdk/core"
import { fuzzyScore } from "@ui-sdk/core/text-match"

type CommandSearchState = { query: string }

const commandSearch = definePrimitive({
  name: "command-search",
  state: (): CommandSearchState => ({ query: "" }),
  api: (context) => ({
    search: (query: string) => context.store.set({ query }),
  }),
  slots: (slot) => ({
    root: slot<object, CommandSearchState>({
      state: (state) => ({ query: state.query }),
    }),
    input: slot({
      attrs: (state) => ({ type: "search", value: state.query }),
      on: {
        input: (event, { api }) =>
          api.search((event.target as HTMLInputElement).value),
      },
    }),
    list: slot({ attrs: () => ({ role: "list" }) }),
    command: slot({ attrs: () => ({ role: "listitem" }) }),
  }),
})

const commands = [
  "Git push",
  "Git pull",
  "Go to file",
  "Open settings",
  "Settings",
  "Résumé template",
  "Toggle sidebar",
]

function rank(query: string) {
  return commands
    .map((command) => ({ command, score: fuzzyScore(command, query) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
}

const createCommandSearch = createPrimitiveFactory(commandSearch)

function Example(handle: Handle) {
  const search = createCommandSearch(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={search.mix.root()}>
      <input
        aria-label="Search commands"
        placeholder="Search commands…"
        mix={search.mix.input()}
      />
      <ul mix={search.mix.list()}>
        {rank(search.state.query).map(({ command, score }) => (
          <li key={command} mix={search.mix.command()}>
            {command}
            <span data-slot="hint">{score.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { Example, createCommandSearch }
