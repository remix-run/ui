import { on, type Handle } from "@remix-run/component"
import { useAsyncOptions } from "../src/async-options"
import { shortcuts, useShortcut, useShortcutHint } from "../src/shortcuts"

const helperState = {
  requests: [] as { query: string; signal: AbortSignal }[],
  results: [] as ((items: string[]) => void)[],
  shortcuts: () => shortcuts.list().map(({ keys }) => keys),
}

function Helpers(handle: Handle) {
  let hits = 0
  const stop = useShortcut(handle, "mod+y", () => {
    hits++
    handle.update()
  })
  useShortcut(handle, "mod+u", () => {
    hits++
    handle.update()
  })()

  const hint = useShortcutHint(handle, "mod+y")
  const options = useAsyncOptions<string>(
    handle,
    (query, { signal }) => {
      if (!document.getElementById("helper-options")) {
        throw new Error("Loader ran before commit")
      }
      helperState.requests.push({ query, signal })
      return new Promise<string[]>((resolve) => {
        helperState.results.push(resolve)
      })
    },
    { immediate: true, query: "initial", debounce: 0 }
  )

  return () => {
    const keys = hint()
    const state = options.getState()

    return (
      <div>
        <output id="helper-hits" aria-keyshortcuts={keys.ariaKeyshortcuts}>
          {hits}
        </output>
        <kbd id="helper-hint">{keys.text}</kbd>
        <button id="helper-stop" mix={on("click", stop)}>
          Stop shortcut
        </button>
        <input
          id="helper-query"
          mix={on("input", (event) => {
            options.setQuery(event.currentTarget.value)
          })}
        />
        <output id="helper-options">
          {state.status}:{state.items.join(",")}
        </output>
      </div>
    )
  }
}

function LifecycleHelpers(handle: Handle) {
  let shown = true
  return () => (
    <section>
      <button
        id="helper-toggle"
        mix={on("click", () => {
          shown = !shown
          handle.update()
        })}
      >
        Toggle helpers
      </button>
      {shown && <Helpers />}
    </section>
  )
}

export { LifecycleHelpers, helperState }
