import type * as Core from "@ui-sdk/core"
import * as core from "@ui-sdk/core/renderer"
import type * as T from "./primitive-types"

type Props = Record<string, unknown>
type Instance = Core.PrimitiveInstance
type Slot = { instance: Instance; part: Core.Part }
type Scope = T.LifecycleScope

type Meta = {
  owner: Scope
  mounted?: Map<string, { part: Core.Part; count: number }>
  parts?: Map<string, Set<Watch>>
  pending?: Set<Watch>
  behavior?: Set<T.UpdateHandle>
  anchor?: HTMLElement
  anchorListeners?: Set<() => void>
  stop?: () => void
  applied: Props
  callbacks: readonly string[]
  nextId: number
  syncing: boolean
  destroyed: boolean
}

const isBrowser = typeof document !== "undefined"
const allState = Symbol("state")
const behaviors = new WeakMap<Instance, Meta>()
const queued = new WeakMap<
  Scope,
  { owners: Set<Scope>; update: Promise<AbortSignal | undefined> }
>()
const noop = () => {}

function sameProps(a: Props, b: Props, skip?: readonly string[]) {
  for (const key in a) {
    if (!skip?.includes(key) && (!(key in b) || a[key] !== b[key])) {
      return false
    }
  }
  for (const key in b) {
    if (!(key in a) && !skip?.includes(key)) {
      return false
    }
  }
  return true
}

function scheduleUpdate(handle: Scope, owner = handle) {
  const pending = queued.get(handle)
  if (pending) {
    pending.owners.add(owner)
    return pending.update
  }
  const owners = new Set([owner])
  const update = Promise.resolve().then(() => {
    queued.delete(handle)
    for (const source of owners) {
      if (!source.signal.aborted && !handle.signal.aborted) {
        return handle.update?.()
      }
    }
  })
  queued.set(handle, { owners, update })
  return update
}

type Field = string | typeof allState
type View = {
  readState: (part?: Core.Part) => Props
  readPresent: (part?: Core.Part) => boolean
}
type Watch = ReturnType<typeof createWatch>

function createWatch(meta: Meta, handle: T.UpdateHandle, view: View) {
  const fields = new Map<Field, unknown>()
  function read(field: Field, part?: Core.Part) {
    if (field === "present") {
      return view.readPresent(part)
    }
    const state = view.readState(part)
    return field === allState ? state : state[field]
  }
  function check(part?: Core.Part, silent = false) {
    let changed = false
    for (const [field, previous] of fields) {
      const value = read(field, part)
      if (!core.sameSlotState(value, previous)) {
        fields.set(field, value)
        changed = true
      }
    }
    if (changed && !silent && !(meta.syncing && meta.owner === handle)) {
      return scheduleUpdate(handle, meta.owner)
    }
  }
  return { fields, read, check }
}

function listen(instance: Instance, meta: Meta) {
  const needed =
    !meta.destroyed &&
    (!!(isBrowser && meta.owner.update) ||
      !!meta.pending?.size ||
      !!meta.behavior?.size)
  if (needed) {
    meta.stop ??= instance.subscribe((liveOnly = false) => {
      if (meta.destroyed) {
        return
      }
      if (isBrowser && meta.owner.update && !liveOnly && !meta.syncing) {
        scheduleUpdate(meta.owner)
      }
      meta.behavior?.forEach((handle) => {
        if (!meta.syncing || handle !== meta.owner) {
          scheduleUpdate(handle, meta.owner)
        }
      })
      meta.pending?.forEach((watch) => watch.check())
    })
  } else {
    meta.stop?.()
    meta.stop = undefined
  }
}

function fallback(
  instance: Instance,
  meta: Meta,
  watch: Watch,
  needed: boolean
) {
  if (needed) {
    ;(meta.pending ??= new Set()).add(watch)
  } else if (!meta.pending?.delete(watch)) {
    return
  }
  listen(instance, meta)
}

function mount(instance: Instance, part: Core.Part) {
  const meta = behaviors.get(instance)
  if (!meta || meta.destroyed) {
    return
  }
  const key = `${part.slot}:${part.key}`
  const mounted = (meta.mounted ??= new Map())
  const existing = mounted.get(key)
  if (existing?.part === part) {
    existing.count++
  } else {
    mounted.set(key, { part, count: 1 })
  }
  const watches = meta.parts?.get(key)
  if (!watches) {
    return
  }
  for (const watch of watches) {
    fallback(instance, meta, watch, false)
    watch.check(part)
  }
}

function unmount(instance: Instance, part: Core.Part) {
  const meta = behaviors.get(instance)
  if (!meta || meta.destroyed) {
    return
  }
  const key = `${part.slot}:${part.key}`
  const mounted = meta.mounted
  const existing = mounted?.get(key)
  if (mounted && existing?.part === part) {
    if (--existing.count > 0) {
      return
    }
    mounted.delete(key)
  }
  const watches = meta.parts?.get(key)
  if (!watches) {
    return
  }
  for (const watch of watches) {
    fallback(instance, meta, watch, true)
    watch.check()
  }
}

function dispatch(slot: Slot, event: "props" | "change") {
  const { instance, part } = slot
  const meta = behaviors.get(instance)
  const watches = meta?.parts?.get(`${part.slot}:${part.key}`)
  if (!meta || !watches || meta.destroyed) {
    return
  }
  let single: Promise<AbortSignal | undefined> | undefined
  let multiple: Promise<AbortSignal | undefined>[] | undefined
  for (const watch of watches) {
    // A new object prop on every render would otherwise trigger a loop.
    const next = watch.check(part, event === "props")
    if (next) {
      if (!single) {
        single = next
      } else {
        multiple ??= [single]
        multiple.push(next)
      }
    }
  }
  return multiple ? Promise.all(multiple) : single
}

function subscribeBehavior(instance: Instance, handle: T.UpdateHandle) {
  const meta = behaviors.get(instance)
  const { signal } = handle
  if (!isBrowser || !meta || meta.destroyed || signal.aborted) {
    return noop
  }
  const handles = (meta.behavior ??= new Set())
  handles.add(handle)
  listen(instance, meta)
  let active = true
  const unsubscribe = () => {
    if (!active) {
      return
    }
    active = false
    signal.removeEventListener("abort", unsubscribe)
    handles.delete(handle)
    listen(instance, meta)
  }
  signal.addEventListener("abort", unsubscribe, {
    once: true,
    signal: meta.owner.signal,
  })
  return unsubscribe
}

function subscribePart(
  instance: Instance,
  handle: T.UpdateHandle,
  slot: string,
  partKey: string,
  view: View,
  fields?: readonly string[]
) {
  const meta = behaviors.get(instance)
  const { signal } = handle
  if (!isBrowser || !meta || meta.destroyed || signal.aborted) {
    return noop
  }
  const key = `${slot}:${partKey}`
  const parts = (meta.parts ??= new Map())
  const group = parts.get(key) ?? new Set<Watch>()
  const watch = createWatch(meta, handle, view)
  const mounted = meta.mounted?.get(key)?.part
  const list: readonly Field[] = fields?.length ? fields : [allState, "present"]
  for (const field of list) {
    watch.fields.set(field, watch.read(field, mounted))
  }
  group.add(watch)
  parts.set(key, group)
  let active = true
  if (!mounted) {
    const activate = () => {
      if (active && !meta.destroyed && !meta.mounted?.has(key)) {
        fallback(instance, meta, watch, true)
        watch.check()
      }
    }
    if (handle.queueTask) {
      handle.queueTask(activate)
    } else {
      activate()
    }
  }
  const unsubscribe = () => {
    if (!active) {
      return
    }
    active = false
    signal.removeEventListener("abort", unsubscribe)
    fallback(instance, meta, watch, false)
    group.delete(watch)
    if (!group.size) {
      parts.delete(key)
    }
  }
  signal.addEventListener("abort", unsubscribe, {
    once: true,
    signal: meta.owner.signal,
  })
  return unsubscribe
}

function wrapCallbacks(meta: Meta, options: Props) {
  if (!meta.callbacks.length) {
    return options
  }
  let wrapped: Props | undefined
  for (const key of meta.callbacks) {
    const fn = options[key]
    if (typeof fn !== "function") {
      continue
    }
    wrapped ??= { ...options }
    // Completion callbacks fired inside render-time setOptions must run after render.
    wrapped[key] = (...args: unknown[]) => {
      if (meta.syncing) {
        queueMicrotask(() => {
          if (!meta.destroyed) {
            fn(...args)
          }
        })
        return
      }
      return fn(...args)
    }
  }
  return wrapped ?? options
}

function setOptions(instance: Instance, next?: Props) {
  const meta = behaviors.get(instance)
  if (!meta || meta.destroyed || !next) {
    return
  }
  const options: Props = { ...meta.applied, ...next, id: instance.id }
  if (sameProps(meta.applied, options)) {
    return
  }
  meta.applied = options
  meta.syncing = true
  try {
    instance.setOptions(wrapCallbacks(meta, options))
  } finally {
    meta.syncing = false
  }
}

function optionOf(instance: Instance, key: string) {
  return behaviors.get(instance)?.applied[key]
}

function getAnchor(instance: Instance) {
  return behaviors.get(instance)?.anchor
}

function setAnchor(instance: Instance, element: HTMLElement | undefined) {
  const meta = behaviors.get(instance)
  if (!meta || meta.destroyed || meta.anchor === element) {
    return
  }
  meta.anchor = element
  meta.anchorListeners?.forEach((listener) => listener())
}

function subscribeAnchor(
  instance: Instance,
  listener: () => void,
  signal: AbortSignal
) {
  const meta = behaviors.get(instance)
  if (!isBrowser || !meta || meta.destroyed || signal.aborted) {
    return noop
  }
  const listeners = (meta.anchorListeners ??= new Set())
  listeners.add(listener)
  const unsubscribe = () => {
    signal.removeEventListener("abort", unsubscribe)
    listeners.delete(listener)
  }
  signal.addEventListener("abort", unsubscribe, {
    once: true,
    signal: meta.owner.signal,
  })
  return unsubscribe
}

function nextPartId(instance: Instance) {
  return `${instance.id}-p${++behaviors.get(instance)!.nextId}`
}

const counts = new WeakMap<AbortSignal, number>()
let anonymousId = 0
let lastSsrId = ""
let lastSsrCount = 0

function scopeId(scope: Scope) {
  if (!scope.id || scope.id === "ssr-mixin") {
    return `ui-sdk-${++anonymousId}`
  }
  if (!isBrowser) {
    if (scope.id === lastSsrId) {
      lastSsrCount++
    } else {
      lastSsrId = scope.id
      lastSsrCount = 0
    }
    return lastSsrCount
      ? `ui-sdk-${scope.id}-${lastSsrCount}`
      : `ui-sdk-${scope.id}`
  }
  const n = counts.get(scope.signal) ?? 0
  counts.set(scope.signal, n + 1)
  return n ? `ui-sdk-${scope.id}-${n}` : `ui-sdk-${scope.id}`
}

function setup(
  primitive: Core.Primitive,
  scope: Scope,
  input?: Props,
  callbacks: readonly string[] = []
) {
  const { signal } = scope
  const id = scopeId(scope)
  const initial: Props = { ...input, id }
  const meta: Meta = {
    owner: scope,
    applied: initial,
    callbacks,
    nextId: 0,
    syncing: false,
    destroyed: false,
  }
  const instance = primitive(wrapCallbacks(meta, initial))
  behaviors.set(instance, meta)
  function destroy() {
    if (meta.destroyed) {
      return
    }
    meta.destroyed = true
    meta.owner = { signal }
    meta.applied = {}
    meta.stop?.()
    meta.stop = undefined
    meta.mounted?.clear()
    meta.pending?.clear()
    meta.parts?.clear()
    meta.behavior?.clear()
    meta.anchor = undefined
    meta.anchorListeners?.clear()
    instance.destroy()
  }
  if (signal.aborted) {
    destroy()
    return instance
  }
  signal.addEventListener("abort", destroy, { once: true })
  listen(instance, meta)
  return instance
}

export {
  behaviors,
  dispatch,
  getAnchor,
  isBrowser,
  mount,
  nextPartId,
  optionOf,
  sameProps,
  setAnchor,
  setOptions,
  setup,
  subscribeAnchor,
  subscribeBehavior,
  subscribePart,
  unmount,
}
export type { Instance, Props, Slot }
