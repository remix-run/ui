import { on, type Handle } from "remix/component"
import { bindPreference } from "../src/preferences"
import { createAsyncOptions } from "../src/async-options"
import { shortcuts, createShortcut, createShortcutHint } from "../src/shortcuts"

const listeners = new Set<() => void>()
const helperState = {
  listeners,
  view: "grid",
  requests: [] as { query: string; signal: AbortSignal }[],
  results: [] as ((items: string[]) => void)[],
  shortcuts: () => shortcuts.list().map(({ keys }) => keys),
}

function Canceled(handle: Handle) {
  handle.queueTask(() => canceled.cancel())
  const canceled = createAsyncOptions(
    handle,
    () => {
      throw new Error("Started a canceled request")
    },
    { immediate: true }
  )
  return () => <output id="helper-canceled">{canceled.state.status}</output>
}

function Helpers(handle: Handle) {
  const preference = bindPreference(handle, {
    initialState: "list",
    get: () => helperState.view,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  })
  let hits = 0
  const stop = createShortcut(handle, "mod+y", () => {
    hits++
    handle.update()
  })
  createShortcut(handle, "mod+u", () => {
    hits++
    handle.update()
  })()

  const hint = createShortcutHint(handle, "mod+y")
  const options = createAsyncOptions<string>(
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
    const keys = hint.state
    const state = options.state

    return (
      <div>
        <output id="helper-preference">{preference.state}</output>
        <output id="helper-hits" aria-keyshortcuts={keys.ariaKeyshortcuts}>
          {hits}
        </output>
        <kbd id="helper-hint">{keys.text}</kbd>
        <button id="helper-stop" mix={on("click", stop)}>
          Stop shortcut
        </button>
        <input
          id="helper-query"
          mix={[
            on("input", (event) => {
              options.setQuery(event.currentTarget.value, {
                composing: event instanceof InputEvent && event.isComposing,
              })
            }),
            on("compositionend", (event) =>
              options.setQuery(event.currentTarget.value)
            ),
          ]}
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
      <Canceled />
      {shown && <Helpers />}
    </section>
  )
}

export { LifecycleHelpers, helperState }
