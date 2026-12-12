import { initialApple, isApple } from "@ui-sdk/core/renderer"
import {
  ariaKeyshortcuts,
  formatShortcut,
  shortcuts,
  type ShortcutHandler,
  type ShortcutOptions,
} from "@ui-sdk/core/shortcuts"
import type { Handle } from "@remix-run/component"

/**
 * Registers a shortcut after the handle mounts and removes it when the
 * handle is disposed. Returns a function that removes it sooner.
 * @experimental
 */
function useShortcut(
  handle: Pick<Handle, "queueTask" | "signal">,
  keys: string | null | undefined,
  handler: ShortcutHandler,
  options?: ShortcutOptions
) {
  const { signal } = handle
  let unregister: (() => void) | undefined
  let stopped = false

  function stop() {
    stopped = true
    unregister?.()
    signal.removeEventListener("abort", stop)
  }

  if (keys) {
    handle.queueTask(() => {
      if (stopped || signal.aborted) {
        return
      }
      unregister = shortcuts.register(keys, handler, options)
      signal.addEventListener("abort", stop, { once: true })
    })
  }

  return stop
}

/**
 * Returns a getter for the shortcut's text and `ariaKeyshortcuts`. The
 * first render matches the server, then the text follows the platform.
 * @experimental
 */
function useShortcutHint(
  handle: Pick<Handle, "queueTask" | "signal" | "update">,
  keys: string
) {
  let apple = initialApple()

  handle.queueTask(() => {
    if (handle.signal.aborted) {
      return
    }
    const platform = isApple()
    if (platform !== apple) {
      apple = platform
      handle.update()
    }
  })

  return () => ({
    text: formatShortcut(keys, apple),
    ariaKeyshortcuts: ariaKeyshortcuts(keys, apple),
  })
}

export {
  ariaKeyshortcuts,
  formatShortcut,
  registerShortcut,
  shortcuts,
} from "@ui-sdk/core/shortcuts"
export type {
  ShortcutHandler,
  ShortcutInfo,
  ShortcutKeys,
  ShortcutOptions,
  Shortcuts,
} from "@ui-sdk/core/shortcuts"
export { useShortcut, useShortcutHint }
