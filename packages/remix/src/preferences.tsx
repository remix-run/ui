import { preferencesScript, type PreferenceLike } from "@ui-sdk/core"
import {
  ref,
  unsafeHTML,
  type Handle,
  type RemixNode,
} from "@remix-run/component"

/**
 * Preferences to apply, the script nonce and the content they wrap.
 * @experimental
 */
type PreferencesProps = {
  preferences: readonly PreferenceLike[]
  nonce?: string
  children?: RemixNode
}

/**
 * Apply preferences before first paint and keep their attributes in sync.
 * @experimental
 */
function Preferences(handle: Handle<PreferencesProps>) {
  let mounted = false
  let element: HTMLDivElement | undefined
  const values = new Map<PreferenceLike, string>()
  let currentList: readonly PreferenceLike[] = []
  let stop = () => {}

  function apply(list: readonly PreferenceLike[], shouldUpdate: boolean) {
    let localChanged = false
    for (const preference of list) {
      const next = preference.get().value
      if (!preference.global && values.get(preference) !== next) {
        localChanged = true
      }
      values.set(preference, next)
      ;(preference.global ? document.documentElement : element)?.setAttribute(
        preference.attribute,
        next
      )
    }
    if (shouldUpdate && localChanged) {
      handle.update()
    }
  }

  function follow(list: readonly PreferenceLike[]) {
    stop()
    currentList = list
    let subscribing = true
    const stops = list.map((p) =>
      p.subscribe(() => apply(currentList, !subscribing))
    )
    subscribing = false
    apply(list, true)
    stop = () => stops.forEach((fn) => fn())
  }

  handle.queueTask(() => {
    if (handle.signal.aborted) {
      return
    }
    mounted = true
    follow(handle.props.preferences)
    handle.signal.addEventListener("abort", () => stop(), { once: true })
  })

  return () => {
    const { preferences, nonce, children } = handle.props
    if (
      mounted &&
      (preferences.length !== currentList.length ||
        preferences.some((p, i) => p !== currentList[i]))
    ) {
      handle.queueTask(() => {
        if (!handle.signal.aborted) {
          follow(handle.props.preferences)
        }
      })
    }

    const attrs: Record<string, string> = {}
    for (const preference of preferences) {
      if (!preference.global) {
        attrs[preference.attribute] =
          values.get(preference) ?? preference.initialState.value
      }
    }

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
 * Read a preference in render, starting with the server value until mount.
 * @experimental
 */
function usePreference<State>(
  handle: Handle<any, any>,
  preference: {
    get: () => State
    initialState: State
    subscribe: (listener: () => void) => () => void
  }
) {
  let state = preference.initialState

  handle.queueTask(() => {
    if (handle.signal.aborted) {
      return
    }
    const stop = preference.subscribe(() => {
      state = preference.get()
      handle.update()
    })
    if (handle.signal.aborted) {
      stop()
      return
    }
    const current = preference.get()
    if (current !== state) {
      state = current
      handle.update()
    }
    handle.signal.addEventListener("abort", () => stop(), { once: true })
  })

  return () => state
}

export { Preferences, usePreference, type PreferencesProps }
