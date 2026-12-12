import type { Handle } from "@remix-run/component"
import {
  createAsyncOptions,
  type AsyncOptionsContext,
  type AsyncOptionsOptions,
} from "@ui-sdk/core/async-options"

/**
 * Loads options for a handle and renders when they change. An immediate load
 * starts after mount. Disposing the handle stops any pending or running load.
 * @experimental
 */
function useAsyncOptions<Item>(
  handle: Pick<Handle, "queueTask" | "signal" | "update">,
  load: (
    query: string,
    context: AsyncOptionsContext
  ) => Promise<Item[] | { items: Item[]; hasMore?: boolean }>,
  { immediate, ...options }: AsyncOptionsOptions = {}
) {
  const helper = createAsyncOptions(load, options)
  const initial = helper.getState()
  const loading = { ...initial, status: "loading" as const }
  const { signal } = handle

  let stop: (() => void) | undefined
  signal.addEventListener(
    "abort",
    () => {
      stop?.()
      helper.cancel()
    },
    { once: true }
  )

  handle.queueTask(() => {
    if (signal.aborted) {
      return
    }

    stop = helper.subscribe(() => {
      queueMicrotask(() => {
        if (!signal.aborted) {
          handle.update()
        }
      })
    })

    const { status, items } = helper.getState()
    if (immediate && status === "idle" && !items.length) {
      helper.reload()
    }
  })

  return {
    ...helper,
    getState() {
      const state = helper.getState()
      return immediate && state === initial ? loading : state
    },
  }
}

export { createAsyncOptions } from "@ui-sdk/core/async-options"
export type {
  AsyncOptions,
  AsyncOptionsContext,
  AsyncOptionsOptions,
  AsyncOptionsState,
  AsyncOptionsStatus,
} from "@ui-sdk/core/async-options"
export { useAsyncOptions }
