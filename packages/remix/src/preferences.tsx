import { preferencesScript, type PreferenceLike } from "@ui-sdk/core"
import {
  ref,
  unsafeHTML,
  type Handle,
  type RemixNode,
} from "@remix-run/component"

export type PreferencesProps = {
  /** The preferences to show, from `createPreference` or `createColorScheme`. */
  preferences: readonly PreferenceLike[]
  /** The nonce your Content Security Policy gives inline scripts. */
  nonce?: string
  children?: RemixNode
}

/**
 * Shows preferences on `data-*` attributes so CSS styles by them from the first
 * paint: global preferences on `<html>`, the rest on a `display: contents`
 * wrapper element. On the server it renders one inline script as its first
 * child so saved values are applied before hydration.
 */
export function Preferences(handle: Handle<PreferencesProps>): () => RemixNode {
  let mounted = false
  let element: HTMLDivElement | undefined
  let values = handle.props.preferences.map((p) => p.initialState.value)
  let currentList: readonly PreferenceLike[] = []
  let stop = () => {}

  function follow(list: readonly PreferenceLike[]) {
    stop()
    currentList = list
    const read = () => {
      values = list.map((p) => p.get().value)
      for (const preference of list) {
        ;(preference.global ? document.documentElement : element)?.setAttribute(
          preference.attribute,
          preference.get().value
        )
      }
      handle.update()
    }
    const stops = list.map((p) => p.subscribe(read))
    read()
    stop = () => stops.forEach((fn) => fn())
  }

  handle.queueTask(() => {
    if (handle.signal.aborted) return
    mounted = true
    follow(handle.props.preferences)
    handle.signal.addEventListener("abort", () => stop())
  })

  return () => {
    const { preferences, nonce, children } = handle.props
    if (
      mounted &&
      (preferences.length !== currentList.length ||
        preferences.some((p, i) => p !== currentList[i]))
    ) {
      handle.queueTask(() => {
        if (!handle.signal.aborted) follow(preferences)
      })
    }

    const attrs: Record<string, string> = {}
    preferences.forEach((preference, index) => {
      if (!preference.global) {
        attrs[preference.attribute] =
          values[index] ?? preference.initialState.value
      }
    })

    return (
      <div
        data-slot="preferences"
        style={{ display: "contents" }}
        mix={ref((node: HTMLDivElement) => {
          element = node
        })}
        {...attrs}
      >
        {mounted ? null : (
          <script
            nonce={nonce}
            innerHTML={unsafeHTML(preferencesScript(preferences))}
          />
        )}
        {children}
      </div>
    )
  }
}

/**
 * Subscribes a Remix component to a preference and triggers `handle.update()`
 * when its value changes after mount. Returns a getter for the current state
 * (`initialState` on the server and first render, then live browser state).
 */
export function usePreference<State>(
  handle: Handle<any, any>,
  preference: {
    get: () => State
    initialState: State
    subscribe: (listener: () => void) => () => void
  }
): () => State {
  let state = preference.initialState

  handle.queueTask(() => {
    if (handle.signal.aborted) return
    const stop = preference.subscribe(() => {
      state = preference.get()
      handle.update()
    })
    const current = preference.get()
    if (current !== state) {
      state = current
      handle.update()
    }
    handle.signal.addEventListener("abort", () => stop())
  })

  return () => state
}
