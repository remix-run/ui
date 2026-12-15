import { preferencesScript, type PreferenceLike } from "@ui-sdk/core"
import {
  ref,
  unsafeHTML,
  type Handle,
  type Props,
  type RemixNode,
} from "@remix-run/component"

/**
 * Preferences to apply, the script nonce and the content they wrap.
 * @experimental
 */
type PreferencesProps = Omit<Props<"div">, "children"> & {
  preferences: readonly PreferenceLike[]
  nonce?: string
  children?: RemixNode
}

function sameList(a: readonly PreferenceLike[], b: readonly PreferenceLike[]) {
  return a.length === b.length && a.every((item, index) => item === b[index])
}

/**
 * Apply preferences before first paint and keep their attributes in sync.
 * @experimental
 */
function Preferences(handle: Handle<PreferencesProps>) {
  let mounted = false
  let element: HTMLDivElement | undefined
  const values = new WeakMap<PreferenceLike, string>()
  let currentList: readonly PreferenceLike[] = []
  let stop = () => {}
  let syncQueued = false

  function apply(list: readonly PreferenceLike[]) {
    for (const preference of list) {
      const next = preference.get().value
      values.set(preference, next)
      ;(preference.global ? document.documentElement : element)?.setAttribute(
        preference.attribute,
        next
      )
    }
  }

  function follow(list: readonly PreferenceLike[]) {
    stop()
    currentList = list
    let subscribing = true
    const stops = list.map((p) =>
      p.subscribe(() => {
        if (!subscribing) {
          apply(currentList)
        }
      })
    )
    subscribing = false
    apply(list)
    stop = () => stops.forEach((fn) => fn())
  }

  handle.queueTask(() => {
    if (handle.signal.aborted) {
      return
    }
    mounted = true
    follow(handle.props.preferences)
    handle.signal.addEventListener("abort", () => stop(), { once: true })
    // Remove the first-paint inline script now that live attributes are synced.
    handle.update()
  })

  const hostRef = ref((node: HTMLDivElement, signal: AbortSignal) => {
    element = node
    signal.addEventListener(
      "abort",
      () => {
        if (element === node) {
          element = undefined
        }
      },
      { once: true }
    )
  })

  return () => {
    const { preferences, nonce, children, style, mix, ...rest } = handle.props
    if (mounted && !syncQueued && !sameList(preferences, currentList)) {
      syncQueued = true
      handle.queueTask(() => {
        syncQueued = false
        if (
          !handle.signal.aborted &&
          !sameList(handle.props.preferences, currentList)
        ) {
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
        {...rest}
        data-slot="preferences"
        style={
          typeof style === "string"
            ? `display:contents;${style}`
            : { display: "contents", ...style }
        }
        mix={mix ? [hostRef, ...(Array.isArray(mix) ? mix : [mix])] : hostRef}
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
function bindPreference<State>(
  handle: Pick<Handle, "signal" | "update" | "queueTask">,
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
    const sync = () => {
      if (handle.signal.aborted) {
        return
      }
      const next = preference.get()
      if (next !== state) {
        state = next
        handle.update()
      }
    }
    const stop = preference.subscribe(sync)
    sync()
    handle.signal.addEventListener("abort", () => stop(), { once: true })
  })

  return {
    get state() {
      return state
    },
  }
}

export { Preferences, bindPreference, type PreferencesProps }
