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
function createShortcut(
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
    unregister = undefined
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
 * The hint starts with the server's text and follows the platform after mount.
 * @experimental
 */
function createShortcutHint(
  handle: Pick<Handle, "queueTask" | "signal" | "update">,
  keys: string | (() => string)
) {
  function describe(value: string, apple: boolean) {
    return {
      text: formatShortcut(value, apple),
      ariaKeyshortcuts: ariaKeyshortcuts(value, apple),
    }
  }

  let apple = initialApple()
  let cached: ReturnType<typeof describe> | undefined

  handle.queueTask(() => {
    if (handle.signal.aborted) {
      return
    }
    const platform = isApple()
    if (platform !== apple) {
      apple = platform
      cached = undefined
      handle.update()
    }
  })

  return {
    get state() {
      return typeof keys === "function"
        ? describe(keys(), apple)
        : (cached ??= describe(keys, apple))
    },
  }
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
export { createShortcut, createShortcutHint }
