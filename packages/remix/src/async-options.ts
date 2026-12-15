import type { Handle } from "@remix-run/component"
import {
  createAsyncOptions as createLoader,
  type AsyncOptionsContext,
  type AsyncOptionsOptions,
  type AsyncOptionsState,
} from "@ui-sdk/core/async-options"

function sameState<Item>(
  a: AsyncOptionsState<Item>,
  b: AsyncOptionsState<Item>
) {
  return (
    a.status === b.status &&
    a.items === b.items &&
    a.hasMore === b.hasMore &&
    a.error === b.error &&
    a.query === b.query
  )
}

/**
 * Loads options for a handle and renders when they change. An immediate load
 * starts after mount. Disposing the handle stops any pending or running load.
 * @experimental
 */
function createAsyncOptions<Item>(
  handle: Pick<Handle, "queueTask" | "signal" | "update">,
  load: (
    query: string,
    context: AsyncOptionsContext
  ) => Promise<Item[] | { items: Item[]; hasMore?: boolean }>,
  { immediate, ...options }: AsyncOptionsOptions = {}
) {
  const helper = createLoader(load, options)
  const { signal } = handle
  const loading: AsyncOptionsState<Item> = {
    ...helper.getState(),
    status: "loading",
  }
  const initial = immediate && !signal.aborted ? loading : helper.getState()
  let state = initial
  let mounted = false
  let updateQueued = false

  function scheduleUpdate() {
    if (!mounted || updateQueued || signal.aborted) {
      return
    }
    updateQueued = true
    queueMicrotask(() => {
      updateQueued = false
      if (!signal.aborted) {
        handle.update()
      }
    })
  }

  function sync() {
    const next = helper.getState()
    if (sameState(state, next)) {
      state = next
      return
    }
    state = next
    scheduleUpdate()
  }

  function cancel() {
    if (state === loading) {
      sync()
    } else {
      helper.cancel()
    }
  }

  if (!signal.aborted) {
    const stop = helper.subscribe(sync)
    signal.addEventListener(
      "abort",
      () => {
        mounted = false
        cancel()
        stop()
      },
      { once: true }
    )

    handle.queueTask(() => {
      if (signal.aborted) {
        return
      }
      mounted = true
      if (state === loading) {
        helper.reload()
      } else if (!sameState(state, initial)) {
        scheduleUpdate()
      }
    })
  }

  return {
    setQuery: helper.setQuery,
    loadMore: helper.loadMore,
    reload: helper.reload,
    cancel,
    get state() {
      return state
    },
  }
}

/**
 * The current results and controls for a search bound to a Remix handle.
 * @experimental
 */
type AsyncOptions<Item> = ReturnType<typeof createAsyncOptions<Item>>

export type {
  AsyncOptionsContext,
  AsyncOptionsOptions,
  AsyncOptionsState,
  AsyncOptionsStatus,
} from "@ui-sdk/core/async-options"
export { createAsyncOptions, type AsyncOptions }
