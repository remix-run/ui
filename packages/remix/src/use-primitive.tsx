import type {
  Attrs,
  OptionsOf,
  Part,
  Primitive,
  PrimitiveInstance,
  PropsOf,
  SlotName,
  StateOf,
  TypesOf,
} from "@ui-sdk/core"
import {
  attrs as partAttrs,
  bind,
  conditional,
  directNames,
  partState,
  present as isPresent,
  renderVersion,
  sameSlotState,
  schemaOf,
  selectedKeys,
  subscribe,
  takeOwnId,
  yieldToAuthor,
  type Feature,
} from "@ui-sdk/core/renderer"
import {
  createElement,
  createMixin,
  type ElementProps,
  type Handle,
  type MixinDescriptor,
  type MixinHandle,
  type RemixNode,
} from "@remix-run/component"

const emptyObject: Record<string, unknown> = Object.freeze({})
const host = { by: "framework", attaches: [] } as const
const isBrowser = typeof document !== "undefined"

// "group-label" -> "groupLabel"
const camel = (name: string) =>
  name.replace(/-(\w)/g, (_, char: string) => char.toUpperCase())

// "tabs" -> "Tabs"
const pascal = (name: string) =>
  name.replace(/(^|-)(\w)/g, (_, _dash, char: string) => char.toUpperCase())

// Parse CSS string into a style object only when merging with an author's style object.
const parsedStyles = new Map<string, Record<string, string>>()

function parseStyle(css: string): Record<string, string> {
  let style = parsedStyles.get(css)
  if (style) {
    return style
  }
  style = {}
  for (const declaration of css.split(";")) {
    const index = declaration.indexOf(":")
    if (index === -1) {
      continue
    }
    const name = declaration.slice(0, index).trim()
    style[
      name.startsWith("--")
        ? name
        : name.replace(/-(\w)/g, (_, char: string) => char.toUpperCase())
    ] = declaration.slice(index + 1).trim()
  }
  if (parsedStyles.size >= 500) {
    parsedStyles.clear()
  }
  parsedStyles.set(css, style)
  return style
}

// Attributes in `skip` may differ because core writes them directly to the bound element.
function sameAttrs(a: Attrs, b: Attrs, skip?: readonly string[]) {
  const skipLen = skip?.length ?? 0
  let aCount = 0
  if (skipLen === 0) {
    for (const key in a) {
      aCount++
      if (a[key] !== b[key] || !(key in b)) {
        return false
      }
    }
  } else if (skipLen === 1) {
    const only = skip![0]
    for (const key in a) {
      aCount++
      if (key !== only && (a[key] !== b[key] || !(key in b))) {
        return false
      }
    }
  } else {
    for (const key in a) {
      aCount++
      if ((a[key] !== b[key] || !(key in b)) && !skip!.includes(key)) {
        return false
      }
    }
  }
  let bCount = 0
  for (const _ in b) {
    bCount++
  }
  return aCount === bCount
}

function stripChildren<T extends Record<string, unknown>>(props: T): Omit<T, "children"> {
  if (!("children" in props)) {
    return props
  }
  const { children: _children, ...rest } = props
  return rest
}

function sameProps(a: Record<string, unknown>, b: Record<string, unknown>) {
  let aCount = 0
  for (const key in a) {
    if (key === "children") continue
    aCount++
    if (a[key] !== b[key]) return false
  }
  let bCount = 0
  for (const key in b) {
    if (key === "children") continue
    bCount++
  }
  return aCount === bCount
}

function mergeStyle(partStyle: string, authorStyle: unknown) {
  if (authorStyle == null) {
    return partStyle
  }
  if (typeof authorStyle === "string") {
    return `${partStyle};${authorStyle}`
  }
  if (typeof authorStyle === "object") {
    return { ...parseStyle(partStyle), ...(authorStyle as Record<string, unknown>) }
  }
  return partStyle
}

/**
 * Camel-cases a kebab-case slot name, e.g. `"group-label"` -> `"groupLabel"`.
 */
type CamelCase<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Head}${Capitalize<CamelCase<Tail>>}`
  : S

/**
 * Tuple for a mixin factory's argument: optional when every property is optional.
 */
type MixinArgs<T> = {} extends T ? [props?: T] : [props: T]

/**
 * The handle stored in context for a UI SDK primitive instance.
 */
export type PrimitiveHandle<P extends Primitive> = {
  /** The primitive definition this handle instantiates. */
  primitive: P
  /** The underlying `@ui-sdk/core` instance. */
  instance: ReturnType<P>
  /** Current state snapshot. */
  readonly state: TypesOf<P>["state"]
  /** The primitive's public API methods. */
  readonly api: TypesOf<P>["api"]
}

/**
 * A Remix mixin factory bound to a specific slot of a primitive.
 */
export type SlotMixin<Props> = (
  ...args: MixinArgs<Props>
) => MixinDescriptor<HTMLElement, [slotProps: Props], ElementProps>

/**
 * Props for a primitive's `Context` provider component.
 */
export type PrimitiveContextProps<P extends Primitive> = OptionsOf<P> & {
  children?: RemixNode
}

/**
 * Props for a primitive's conditional `Present` component.
 */
export type PresentProps<P extends Primitive, S extends SlotName<P> = SlotName<P>> = {
  slot: S
  props?: PropsOf<P, S>
  children?: RemixNode | ((state: StateOf<P, S>) => RemixNode)
}

/**
 * Props for a primitive's reactive `State` reader component.
 */
export type StateProps<P extends Primitive, S extends SlotName<P> = SlotName<P>> = {
  slot: S
  props?: PropsOf<P, S>
  children: (state: StateOf<P, S>) => RemixNode
}

type SlotMixins<P extends Primitive> = {
  [S in SlotName<P> as CamelCase<S & string>]: S extends "root"
    ? SlotMixin<PropsOf<P, S> & Partial<OptionsOf<P>>>
    : SlotMixin<PropsOf<P, S>>
}

/**
 * The Remix mixin-first binding for a `@ui-sdk/core` primitive.
 */
export type PrimitiveMixins<P extends Primitive> = SlotMixins<P> & {
  /** Provides a scoped primitive instance to descendant slot mixins. */
  Context: (handle: Handle<PrimitiveContextProps<P>, PrimitiveHandle<P>>) => () => RemixNode
  /** Conditionally renders children based on a slot's `present` predicate. */
  Present: <S extends SlotName<P>>(
    handle: Handle<PresentProps<P, S>, SlotName<P>>
  ) => () => RemixNode
  /** Subscribes to a slot's public state and renders children when it changes. */
  State: <S extends SlotName<P>>(handle: Handle<StateProps<P, S>>) => () => RemixNode
  /** Reads the nearest `PrimitiveHandle` from a component or mixin handle. */
  useHandle: (handle: { context: { get: Handle["context"]["get"] } }) => PrimitiveHandle<P>
}

function makeHandle<P extends Primitive>(
  primitive: P,
  instance: ReturnType<P>
): PrimitiveHandle<P> {
  return {
    primitive,
    instance,
    get state() {
      return instance.get() as TypesOf<P>["state"]
    },
    get api() {
      return instance.api as TypesOf<P>["api"]
    },
  }
}

/**
 * Creates a `@ui-sdk/core` primitive instance inside a Remix component's setup
 * scope, syncs option updates, and destroys it when `handle.signal` aborts.
 */
export function usePrimitive<P extends Primitive>(
  handle: Handle<any, any>,
  primitive: P,
  getOptions: () => OptionsOf<P>
): PrimitiveHandle<P> & { sync: () => void } {
  const id = `ui-sdk-${handle.id}`
  let lastOptions = getOptions() as Record<string, unknown>
  const instance = primitive({
    ...lastOptions,
    id,
  }) as ReturnType<P>

  handle.signal.addEventListener("abort", () => {
    instance.destroy()
  })

  const primitiveHandle = makeHandle(primitive, instance)

  return {
    primitive: primitiveHandle.primitive,
    instance: primitiveHandle.instance,
    get state() {
      return primitiveHandle.state
    },
    get api() {
      return primitiveHandle.api
    },
    sync() {
      const next = getOptions() as Record<string, unknown>
      if (!sameProps(lastOptions, next)) {
        lastOptions = next
        instance.setOptions({ ...next, id } as OptionsOf<P> & { id: string })
      }
    },
  }
}

/**
 * Creates a Remix mixin factory for a single slot of a primitive.
 *
 * When a primitive's `Context` is mounted above the host element, the mixin
 * joins that shared instance. For `"root"` slots used outside a `Context`,
 * the mixin creates and owns a standalone primitive instance automatically.
 */
export function createPartMixin<P extends Primitive, S extends SlotName<P>>(
  primitive: P,
  slotName: S,
  Context: (handle: Handle<PrimitiveContextProps<P>, PrimitiveHandle<P>>) => () => RemixNode,
  feature?: Feature,
  PresentContext?: (handle: Handle<any, any>) => () => RemixNode
): S extends "root"
  ? SlotMixin<PropsOf<P, S> & Partial<OptionsOf<P>>>
  : SlotMixin<PropsOf<P, S>> {
  const rawMixin = createMixin<HTMLElement, [slotProps: Record<string, unknown>], ElementProps>(
    (handle: MixinHandle<HTMLElement, ElementProps>) => {
      const provided = handle.context.get(Context)
      const standalone = !provided && slotName === "root"
      const insidePresent = PresentContext
        ? handle.context.get(PresentContext) === slotName
        : false

      if (!provided && !standalone) {
        const name = pascal(primitive.name)
        throw new Error(
          `${name} "${String(slotName)}" mixin must be used inside <${name}.Context>.`
        )
      }

      const ownId = standalone ? `ui-sdk-${handle.id}` : ""
      let ownedInstance: PrimitiveInstance | undefined
      let currentInstance: PrimitiveInstance | undefined
      let lastOptions: Record<string, unknown> | undefined
      let currentPart: Part | undefined
      let currentSlotProps: Record<string, unknown> = emptyObject
      let currentKeys = ""
      let lastVersion = -1
      let lastAttrs: Attrs | undefined
      let pendingAttrs: Attrs | undefined
      let pendingVersion = -1
      let pendingPart: Part | undefined
      let pendingSlotProps: Record<string, unknown> | undefined
      let unsubscribe: (() => void) | undefined

      let boundNode: HTMLElement | undefined
      let boundPart: Part | undefined
      let unbind: (() => void) | undefined

      function bindCurrent(node: HTMLElement) {
        boundNode = node
        if (!currentPart) return
        if (boundPart === currentPart && unbind) return
        unbind?.()
        boundPart = currentPart
        unbind = bind(currentPart, node, host)
      }

      function unbindCurrent() {
        unbind?.()
        unbind = undefined
        boundPart = undefined
        boundNode = undefined
      }

      function syncSubscription(
        instance: PrimitiveInstance,
        part: Part,
        slotProps: Record<string, unknown>,
        partChanged: boolean
      ) {
        const nextKeys = selectedKeys(part, slotProps)
        if (!partChanged && nextKeys === currentKeys && unsubscribe) {
          return
        }
        unsubscribe?.()
        currentKeys = nextKeys
        const hasPresent = conditional(part)
        unsubscribe = subscribe(
          part,
          (liveOnly) => {
            if (liveOnly) {
              return
            }
            const version = renderVersion(instance)
            if (version === lastVersion) {
              return
            }
            lastVersion = version
            if (insidePresent && hasPresent && !isPresent(part, currentSlotProps)) {
              return
            }
            const nextAttrs = partAttrs(part, currentSlotProps)
            if (lastAttrs && sameAttrs(nextAttrs, lastAttrs, directNames(part))) {
              return
            }
            pendingAttrs = nextAttrs
            pendingVersion = version
            pendingPart = part
            pendingSlotProps = currentSlotProps
            void handle.update()
          },
          slotProps
        )
      }

      if (isBrowser) {
        handle.addEventListener("insert", (event) => {
          bindCurrent(event.node)
          if (currentPart && currentInstance) {
            syncSubscription(currentInstance, currentPart, currentSlotProps, false)
          }
        })

        handle.addEventListener("remove", () => {
          unsubscribe?.()
          unsubscribe = undefined
          unbindCurrent()
          currentPart = undefined
          currentInstance = undefined
          lastAttrs = undefined
          pendingAttrs = undefined
          pendingPart = undefined
          pendingSlotProps = undefined
          ownedInstance?.destroy()
          ownedInstance = undefined
        })
      }

      return (slotProps, hostProps) => {
        currentSlotProps = slotProps

        let instance: PrimitiveInstance
        if (provided) {
          instance = provided.instance
        } else if (!ownedInstance) {
          lastOptions = { ...slotProps }
          ownedInstance = primitive({
            ...slotProps,
            id: ownId,
          })
          instance = ownedInstance
        } else {
          if (!lastOptions || !sameProps(lastOptions, slotProps)) {
            lastOptions = { ...slotProps }
            ownedInstance.setOptions({ ...slotProps, id: ownId })
          }
          instance = ownedInstance
        }

        if (feature) {
          ;(instance as PrimitiveInstance & { use?: (f: Feature) => void }).use?.(feature)
        }

        const part = instance.part(slotName, slotProps)
        const partChanged = part !== currentPart
        currentPart = part
        currentInstance = instance

        const hasHostId = hostProps.id !== undefined
        if (hasHostId) {
          takeOwnId(part, hostProps.id)
        }

        const version = renderVersion(instance)
        const rawAttrs =
          pendingAttrs &&
          pendingVersion === version &&
          pendingPart === part &&
          pendingSlotProps === slotProps
            ? pendingAttrs
            : partAttrs(part, slotProps)
        pendingAttrs = undefined
        lastAttrs = rawAttrs
        lastVersion = version

        if (isBrowser && boundNode) {
          if (partChanged) {
            bindCurrent(boundNode)
          }
          syncSubscription(instance, part, slotProps, partChanged)
        }

        const direct = part.el ? directNames(part) : undefined
        // Fast path: when hostProps has no overrides (most elements only pass `class`),
        // skip `yieldToAuthor` and attribute object cloning completely.
        let hasOtherHostProps = false
        for (const k in hostProps) {
          if (k !== "class" && k !== "className" && k !== "mix" && k !== "key") {
            hasOtherHostProps = true
            break
          }
        }

        if (!hasOtherHostProps && !direct && rawAttrs.class === undefined && rawAttrs.style === undefined) {
          return createElement(handle.element, rawAttrs)
        }

        const yielded = hasOtherHostProps
          ? yieldToAuthor(rawAttrs, (name) => hostProps[name] !== undefined)
          : rawAttrs

        const nextProps: ElementProps = {}
        for (const key in yielded) {
          const value = yielded[key]
          if (value === undefined) continue
          if (direct?.includes(key)) continue
          if (key === "id" && hasHostId) continue

          if (key === "class") {
            const existing = hostProps.class ?? hostProps.className
            nextProps.class = existing ? `${existing} ${value}` : value
          } else if (key === "style") {
            nextProps.style = mergeStyle(value, hostProps.style)
          } else {
            nextProps[key] = value
          }
        }

        return createElement(handle.element, nextProps)
      }
    }
  )

  return ((slotProps?: Record<string, unknown>) =>
    rawMixin(slotProps ?? emptyObject)) as unknown as S extends "root"
    ? SlotMixin<PropsOf<P, S> & Partial<OptionsOf<P>>>
    : SlotMixin<PropsOf<P, S>>
}

/**
 * Turns any `@ui-sdk/core` primitive into a Remix mixin-first module:
 * - `Context` provider component (manages the primitive instance & option sync)
 * - one Remix mixin per slot (`trigger()`, `content()`, `item({ value })`, etc.)
 * - `Present` component for conditionally mounted slots
 * - `State` component for reactive slot-state render functions
 * - `useHandle` helper to access `state` and `api` inside custom components
 */
function diffKeyed(
  prev: unknown,
  next: unknown,
  notify: (key: string) => void
) {
  if (prev === next) return
  if (typeof prev === "string") notify(prev)
  else if (Array.isArray(prev)) {
    for (let i = 0; i < prev.length; i++) {
      if (typeof prev[i] === "string" && (!Array.isArray(next) || !next.includes(prev[i]))) {
        notify(prev[i])
      }
    }
  }
  if (typeof next === "string") notify(next)
  else if (Array.isArray(next)) {
    for (let i = 0; i < next.length; i++) {
      if (typeof next[i] === "string" && (!Array.isArray(prev) || !prev.includes(next[i]))) {
        notify(next[i])
      }
    }
  }
}

type HubEntry = {
  live: boolean
  run: () => void
}

function createHub(instance: PrimitiveInstance, signal: AbortSignal) {
  const unkeyed = new Set<HubEntry>()
  const byValue = new Map<string, HubEntry | Set<HubEntry>>()
  let subscribed = false
  let prevState = instance.get() as Record<string, unknown>

  function notifyKey(key: string, liveOnly: boolean) {
    const entries = byValue.get(key)
    if (!entries) {
      return
    }
    if (entries instanceof Set) {
      for (const entry of entries) {
        if (!liveOnly || entry.live) {
          entry.run()
        }
      }
      return
    }
    if (!liveOnly || entries.live) {
      entries.run()
    }
  }

  let prevVersion = renderVersion(instance)

  function ensureSubscribed() {
    if (subscribed || !isBrowser) {
      return
    }
    subscribed = true
    prevState = instance.get() as Record<string, unknown>
    prevVersion = renderVersion(instance)
    const unsub = instance.subscribe(() => {
      const nextState = instance.get() as Record<string, unknown>
      const prev = prevState
      prevState = nextState
      const nextVersion = renderVersion(instance)
      const liveOnly = nextVersion === prevVersion
      prevVersion = nextVersion

      if (byValue.size > 0 && prev.highlighted !== nextState.highlighted) {
        diffKeyed(prev.highlighted, nextState.highlighted, (key) =>
          notifyKey(key, liveOnly)
        )
      }

      if (liveOnly) {
        for (const entry of unkeyed) {
          if (entry.live) {
            entry.run()
          }
        }
        return
      }

      for (const entry of unkeyed) {
        entry.run()
      }

      if (byValue.size === 0) {
        return
      }

      // Check whether any non-keyed state property changed (e.g. disabled, hiddenUntilFound).
      let broadcast = false
      for (const k in nextState) {
        if (
          k === "value" ||
          k === "highlighted" ||
          k === "exiting" ||
          k === "kept" ||
          k === "activationDirection" ||
          k === "panels" ||
          k === "open"
        ) {
          continue
        }
        if (nextState[k] !== prev[k]) {
          broadcast = true
          break
        }
      }

      if (broadcast) {
        for (const entries of byValue.values()) {
          if (entries instanceof Set) {
            for (const entry of entries) {
              entry.run()
            }
          } else {
            entries.run()
          }
        }
        return
      }

      diffKeyed(prev.value, nextState.value, (key) => notifyKey(key, false))
      diffKeyed(prev.exiting, nextState.exiting, (key) => notifyKey(key, false))
      diffKeyed(prev.kept, nextState.kept, (key) => notifyKey(key, false))
    })

    signal.addEventListener("abort", () => {
      unsub()
      unkeyed.clear()
      byValue.clear()
    })
  }

  return {
    add(valueKey: string | undefined, entry: HubEntry) {
      ensureSubscribed()
      if (valueKey === undefined) {
        unkeyed.add(entry)
        return
      }
      const existing = byValue.get(valueKey)
      if (!existing) {
        byValue.set(valueKey, entry)
        return
      }
      if (existing instanceof Set) {
        existing.add(entry)
        return
      }
      if (existing !== entry) {
        byValue.set(valueKey, new Set([existing, entry]))
      }
    },
    remove(valueKey: string | undefined, entry: HubEntry) {
      if (valueKey === undefined) {
        unkeyed.delete(entry)
        return
      }
      const existing = byValue.get(valueKey)
      if (!existing) {
        return
      }
      if (existing instanceof Set) {
        existing.delete(entry)
        if (existing.size === 0) {
          byValue.delete(valueKey)
        } else if (existing.size === 1) {
          byValue.set(valueKey, existing.values().next().value!)
        }
        return
      }
      if (existing === entry) {
        byValue.delete(valueKey)
      }
    },
  }
}

type CreateMixinsOptions<P extends Primitive> = {
  onContextRender?: (
    instance: ReturnType<P>,
    children: RemixNode,
    mixins: PrimitiveMixins<P>
  ) => void
}

export function createMixins<P extends Primitive>(
  primitive: P,
  options?: CreateMixinsOptions<P>
): PrimitiveMixins<P> {
  const hubs = new WeakMap<PrimitiveInstance, ReturnType<typeof createHub>>()
  const onContextRender = options?.onContextRender

  function Context(
    handle: Handle<PrimitiveContextProps<P>, PrimitiveHandle<P>>
  ): () => RemixNode {
    const id = `ui-sdk-${handle.id}`
    let lastOptions = stripChildren(handle.props as Record<string, unknown>)
    const instance = primitive({
      ...lastOptions,
      id,
    }) as ReturnType<P>

    hubs.set(instance, createHub(instance, handle.signal))

    handle.signal.addEventListener("abort", () => {
      instance.destroy()
    })

    const primitiveHandle = makeHandle(primitive, instance)
    handle.context.set(primitiveHandle)

    let firstRender = true
    return () => {
      if (firstRender) {
        firstRender = false
      } else {
        const nextOptions = stripChildren(handle.props as Record<string, unknown>)
        if (!sameProps(lastOptions, nextOptions)) {
          lastOptions = nextOptions
          instance.setOptions({ ...nextOptions, id } as OptionsOf<P> & { id: string })
        }
      }
      onContextRender?.(instance, handle.props.children, mixins as PrimitiveMixins<P>)
      return handle.props.children
    }
  }

  function useHandle(handle: {
    context: { get: Handle["context"]["get"] }
  }): PrimitiveHandle<P> {
    const ctx = handle.context.get(Context)
    if (!ctx) {
      const name = pascal(primitive.name)
      throw new Error(`${name} must be used inside <${name}.Context>.`)
    }
    return ctx
  }

  function Present<S extends SlotName<P>>(
    handle: Handle<PresentProps<P, S>, SlotName<P>>
  ): () => RemixNode {
    const { instance } = useHandle(handle)
    const hub = hubs.get(instance)
    handle.context.set(handle.props.slot)
    let subscribed = false
    let currentKey: string | undefined
    let lastShown = false
    let lastState: unknown
    const entry: HubEntry = {
      live: false,
      run: () => {
        const latestProps = (handle.props.props ?? emptyObject) as Record<string, unknown>
        const p = instance.part(handle.props.slot, latestProps)
        const nextShown = isPresent(p, latestProps)
        if (nextShown !== lastShown) {
          void handle.update()
          return
        }
        if (nextShown && typeof handle.props.children === "function") {
          const nextState = partState(p, latestProps)
          if (!sameSlotState(lastState, nextState)) {
            void handle.update()
          }
        }
      },
    }

    if (isBrowser && hub) {
      handle.signal.addEventListener("abort", () => {
        if (subscribed) {
          hub.remove(currentKey, entry)
          subscribed = false
        }
      })
    }

    return () => {
      const slotProps = (handle.props.props ?? emptyObject) as Record<string, unknown>
      handle.context.set(handle.props.slot)
      const part = instance.part(handle.props.slot, slotProps)

      const shown = isPresent(part, slotProps)
      const renderFn = typeof handle.props.children === "function"
      const state = shown && renderFn ? partState(part, slotProps) : undefined

      lastShown = shown
      lastState = state
      entry.live = renderFn

      if (isBrowser && hub) {
        const valueKey = typeof slotProps.value === "string" ? slotProps.value : undefined
        if (!subscribed || valueKey !== currentKey) {
          if (subscribed) {
            hub.remove(currentKey, entry)
          }
          currentKey = valueKey
          subscribed = true
          hub.add(valueKey, entry)
        }
      }

      if (!shown) {
        return null
      }
      return renderFn
        ? (handle.props.children as (state: StateOf<P, S>) => RemixNode)(
            state as StateOf<P, S>
          )
        : (handle.props.children as RemixNode)
    }
  }

  function State<S extends SlotName<P>>(handle: Handle<StateProps<P, S>>): () => RemixNode {
    const { instance } = useHandle(handle)
    const hub = hubs.get(instance)
    let subscribed = false
    let currentKey: string | undefined
    let lastState: unknown
    const entry: HubEntry = {
      live: true,
      run: () => {
        const latestProps = (handle.props.props ?? emptyObject) as Record<string, unknown>
        const p = instance.part(handle.props.slot, latestProps)
        const nextState = partState(p, latestProps)
        if (!sameSlotState(lastState, nextState)) {
          void handle.update()
        }
      },
    }

    if (isBrowser && hub) {
      handle.signal.addEventListener("abort", () => {
        if (subscribed) {
          hub.remove(currentKey, entry)
          subscribed = false
        }
      })
    }

    return () => {
      const slotProps = (handle.props.props ?? emptyObject) as Record<string, unknown>
      const part = instance.part(handle.props.slot, slotProps)
      const state = partState(part, slotProps)
      lastState = state

      if (isBrowser && hub) {
        const valueKey = typeof slotProps.value === "string" ? slotProps.value : undefined
        if (!subscribed || valueKey !== currentKey) {
          if (subscribed) {
            hub.remove(currentKey, entry)
          }
          currentKey = valueKey
          subscribed = true
          hub.add(valueKey, entry)
        }
      }

      return handle.props.children(state as StateOf<P, S>)
    }
  }

  const mixins: Record<string, unknown> = {
    Context,
    Present,
    State,
    useHandle,
  }

  const { slots } = schemaOf(primitive)
  for (const slotName of Object.keys(slots)) {
    mixins[camel(slotName)] = createPartMixin(
      primitive,
      slotName as SlotName<P>,
      Context,
      undefined,
      Present
    )
  }

  return mixins as PrimitiveMixins<P>
}
