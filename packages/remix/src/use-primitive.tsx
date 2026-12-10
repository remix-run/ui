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
  type MixinDescriptor,
  type MixinHandle,
} from "@remix-run/component"

const empty: Record<string, unknown> = Object.freeze({})
const host = { by: "framework", attaches: [] } as const
const isBrowser = typeof document !== "undefined"
const scopeCounts = new WeakMap<object, number>()
const factoryCache = new WeakMap<Primitive, unknown>()
const parsedStyles = new Map<string, Record<string, string>>()
const buses = new WeakMap<PrimitiveInstance, ListenerBus>()

let fallbackId = 0

const camel = (name: string) =>
  name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())

function nextScopeId(scope?: LifecycleScope) {
  if (!scope?.id) {
    return `ui-sdk-${++fallbackId}`
  }
  const n = scopeCounts.get(scope) ?? 0
  scopeCounts.set(scope, n + 1)
  return n === 0 ? `ui-sdk-${scope.id}` : `ui-sdk-${scope.id}-${n}`
}

function useFeature(instance: PrimitiveInstance, feature?: Feature) {
  if (feature) {
    ;(instance as PrimitiveInstance & { use?: (f: Feature) => void }).use?.(
      feature
    )
  }
}

function parseStyle(css: string) {
  let style = parsedStyles.get(css)
  if (style) {
    return style
  }
  style = {}
  for (const decl of css.split(";")) {
    const i = decl.indexOf(":")
    if (i === -1) {
      continue
    }
    const name = decl.slice(0, i).trim()
    style[name.startsWith("--") ? name : camel(name)] = decl.slice(i + 1).trim()
  }
  if (parsedStyles.size >= 500) {
    parsedStyles.clear()
  }
  parsedStyles.set(css, style)
  return style
}

// Attributes in `skip` may differ because core writes them directly to the bound element.
function sameAttrs(a: Attrs, b: Attrs, skip?: readonly string[]) {
  let count = 0
  for (const k in a) {
    count++
    if ((a[k] !== b[k] || !(k in b)) && !skip?.includes(k)) {
      return false
    }
  }
  for (const _ in b) {
    count--
  }
  return count === 0
}

function sameProps(a: Record<string, unknown>, b: Record<string, unknown>) {
  if (a === b) {
    return true
  }
  let count = 0
  for (const k in a) {
    count++
    if (a[k] !== b[k]) {
      return false
    }
  }
  for (const _ in b) {
    count--
  }
  return count === 0
}

function hasOtherHostProps(hostProps: ElementProps) {
  for (const k in hostProps) {
    if (k !== "class" && k !== "className" && k !== "mix" && k !== "key") {
      return true
    }
  }
  return false
}

function mergeStyle(partStyle: string, authorStyle: unknown) {
  if (typeof authorStyle === "string") {
    return `${partStyle};${authorStyle}`
  }
  if (authorStyle && typeof authorStyle === "object") {
    return {
      ...parseStyle(partStyle),
      ...(authorStyle as Record<string, unknown>),
    }
  }
  return partStyle
}

function buildSlotProps(
  rawAttrs: Attrs,
  hostProps: ElementProps,
  direct: readonly string[] | undefined,
  hasHostId: boolean,
  otherHostProps: boolean
) {
  const yielded = otherHostProps
    ? yieldToAuthor(rawAttrs, (name) => hostProps[name] !== undefined)
    : rawAttrs
  const next: ElementProps = {}
  for (const k in yielded) {
    const v = yielded[k]
    if (v === undefined || direct?.includes(k) || (k === "id" && hasHostId)) {
      continue
    }
    if (k === "class") {
      const existing = hostProps.class ?? hostProps.className
      next.class = existing ? `${existing} ${v}` : v
    } else if (k === "style") {
      next.style = mergeStyle(v, hostProps.style)
    } else {
      next[k] = v
    }
  }
  return next
}

function normalizeSlotProps(arg0: unknown, arg1: unknown) {
  if (arg0 === undefined) {
    return empty
  }
  if (typeof arg0 === "object" && arg0 !== null && arg1 === undefined) {
    return arg0 as Record<string, unknown>
  }
  return arg1 !== undefined
    ? { ...(arg1 as Record<string, unknown>), value: arg0 }
    : { value: arg0 }
}

type LifecycleScope = {
  id?: string
  signal?: AbortSignal
}

type HighlightDetail = {
  previous: unknown
  current: unknown
}

type BehaviorCallbacks = {
  change?: () => void
  present?: () => void
  highlight?: (detail: HighlightDetail) => void
}

type CreateOptions<P extends Primitive> = OptionsOf<P> & {
  onChange?: () => void
  onPresent?: () => void
}

type CamelCase<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Head}${Capitalize<CamelCase<Tail>>}`
  : S

type ExtraSlotProps = Record<string, Record<string, unknown>>

type ValueOf<Props> = Props extends { value: infer V } ? V : never

type ValueShorthand<Props> = ValueOf<Props> extends string | number
  ? ValueOf<Props>
  : string | number

type SlotMixin<Props> = [ValueOf<Props>] extends [never]
  ? {} extends Props
    ? (props?: Props) => MixinDescriptor<HTMLElement, any, ElementProps>
    : (props: Props) => MixinDescriptor<HTMLElement, any, ElementProps>
  : {
      (props: Props): MixinDescriptor<HTMLElement, any, ElementProps>
      (
        value: ValueShorthand<Props>,
        props?: Omit<Props, "value">
      ): MixinDescriptor<HTMLElement, any, ElementProps>
    }

type SlotLookup<P extends Primitive, Extra extends ExtraSlotProps = {}> = {
  [S in SlotName<P>]: PropsOf<P, S>
} & Extra

type AllSlotName<P extends Primitive, Extra extends ExtraSlotProps = {}> =
  keyof SlotLookup<P, Extra> & string

type SlotStateResult<P extends Primitive, S extends string> = S extends SlotName<P>
  ? StateOf<P, S>
  : Record<string, unknown>

type SlotView<State> = Readonly<State> & {
  readonly present: boolean
  readonly state: Readonly<State>
}

type SlotLookupFn<Props, State> = {} extends Props
  ? SlotView<State> & ((props?: Props) => SlotView<State>)
  : [ValueOf<Props>] extends [never]
    ? (props: Props) => SlotView<State>
    : {
        (props: Props): SlotView<State>
        (
          value: ValueShorthand<Props>,
          props?: Omit<Props, "value">
        ): SlotView<State>
      }

type SlotMixins<P extends Primitive, Extra extends ExtraSlotProps = {}> = {
  [S in AllSlotName<P, Extra> as CamelCase<S>]: SlotMixin<
    SlotLookup<P, Extra>[S]
  >
}

type SlotLookups<P extends Primitive, Extra extends ExtraSlotProps = {}> = {
  [S in AllSlotName<P, Extra> as CamelCase<S>]: SlotLookupFn<
    SlotLookup<P, Extra>[S],
    SlotStateResult<P, S>
  >
}

type HasOpen<P extends Primitive> = "content" extends SlotName<P>
  ? true
  : TypesOf<P>["state"] extends { open: boolean }
    ? true
    : false

type OpenField<P extends Primitive> = HasOpen<P> extends true
  ? { readonly open: boolean }
  : {}

type PrimitiveBehavior<P extends Primitive, Extra extends ExtraSlotProps = {}> =
  SlotLookups<P, Extra> &
    OpenField<P> & {
      readonly mix: SlotMixins<P, Extra>
      readonly instance: ReturnType<P>
      readonly api: TypesOf<P>["api"]
      readonly state: TypesOf<P>["state"]
      on: (scope: LifecycleScope, callbacks: BehaviorCallbacks) => () => void
    }

type PrimitiveFactory<P extends Primitive, Extra extends ExtraSlotProps = {}> =
  {} extends OptionsOf<P>
    ? (
        scope: LifecycleScope,
        options?: CreateOptions<P>
      ) => PrimitiveBehavior<P, Extra>
    : (
        scope: LifecycleScope,
        options: CreateOptions<P>
      ) => PrimitiveBehavior<P, Extra>

type FactoryConfig<Extra extends ExtraSlotProps = {}> = {
  features?: { [K in keyof Extra]?: Feature }
}

type ListenerBus = ReturnType<typeof createListenerBus>

function createListenerBus(
  instance: PrimitiveInstance,
  ownerSignal?: AbortSignal
) {
  const change: (() => void)[] = []
  const present: (() => void)[] = []
  const highlight: ((detail: HighlightDetail) => void)[] = []
  let unsub: (() => void) | undefined
  let prev = instance.get() as Record<string, unknown>
  let prevVersion = renderVersion(instance)
  const hasPopup = "mounted" in prev || "open" in prev
  const hasPanels = "exiting" in prev || "kept" in prev

  function ensureSubscribed() {
    if (unsub || !isBrowser) {
      return
    }
    prev = instance.get() as Record<string, unknown>
    prevVersion = renderVersion(instance)
    unsub = instance.subscribe(() => {
      const next = instance.get() as Record<string, unknown>
      const before = prev
      prev = next
      const version = renderVersion(instance)
      const liveOnly = version === prevVersion
      prevVersion = version

      if (highlight.length > 0 && before.highlighted !== next.highlighted) {
        const detail = {
          previous: before.highlighted,
          current: next.highlighted,
        }
        for (let i = 0; i < highlight.length; i++) {
          highlight[i](detail)
        }
      }
      if (liveOnly) {
        return
      }
      if (present.length > 0) {
        const changed = hasPopup
          ? before.mounted !== next.mounted ||
            before.open !== next.open ||
            before.prepared !== next.prepared
          : hasPanels
            ? before.value !== next.value ||
              before.exiting !== next.exiting ||
              before.kept !== next.kept
            : true
        if (changed) {
          for (let i = 0; i < present.length; i++) {
            present[i]()
          }
        }
      }
      for (let i = 0; i < change.length; i++) {
        change[i]()
      }
    })
    ownerSignal?.addEventListener("abort", () => {
      unsub?.()
      unsub = undefined
      change.length = present.length = highlight.length = 0
    })
  }

  function drop<T>(list: T[], fn: T) {
    const i = list.indexOf(fn)
    if (i !== -1) {
      list.splice(i, 1)
    }
  }

  return {
    hasPresent: () => present.length > 0,
    add(scope: LifecycleScope | undefined, callbacks: BehaviorCallbacks) {
      const { change: onC, present: onP, highlight: onH } = callbacks
      if (!isBrowser || scope?.signal?.aborted || (!onC && !onP && !onH)) {
        return () => {}
      }
      ensureSubscribed()
      if (onC) {
        change.push(onC)
      }
      if (onP) {
        present.push(onP)
      }
      if (onH) {
        highlight.push(onH)
      }
      let active = true
      const stop = () => {
        if (!active) {
          return
        }
        active = false
        if (onC) {
          drop(change, onC)
        }
        if (onP) {
          drop(present, onP)
        }
        if (onH) {
          drop(highlight, onH)
        }
      }
      scope?.signal?.addEventListener("abort", stop, { once: true })
      return stop
    },
  }
}

type SlotCache = {
  props: ElementProps
  slotProps: Record<string, unknown>
  cls: unknown
  clsName: unknown
  style: unknown
}

function createSlotRuntime(
  handle: MixinHandle<HTMLElement, ElementProps>,
  slotName: string,
  feature?: Feature,
  onRemove?: () => void
) {
  let currentInstance: PrimitiveInstance | undefined
  let currentPart: Part | undefined
  let currentSlotProps: Record<string, unknown> = empty
  let currentKeys = ""
  let lastVersion = -1
  let lastAttrs: Attrs | undefined
  let cached: SlotCache | undefined
  let dirty = true
  let pending:
    | { attrs: Attrs; version: number; part: Part; props: Record<string, unknown> }
    | undefined
  let unsubscribe: (() => void) | undefined
  let boundNode: HTMLElement | undefined
  let boundPart: Part | undefined
  let unbind: (() => void) | undefined

  function bindNode(node: HTMLElement) {
    boundNode = node
    if (!currentPart || (boundPart === currentPart && unbind)) {
      return
    }
    unbind?.()
    boundPart = currentPart
    unbind = bind(currentPart, node, host)
  }

  function syncSub(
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
        dirty = true
        if (
          hasPresent &&
          buses.get(instance)?.hasPresent() &&
          !isPresent(part, currentSlotProps)
        ) {
          return
        }
        const nextAttrs = partAttrs(part, currentSlotProps)
        if (lastAttrs && sameAttrs(nextAttrs, lastAttrs, directNames(part))) {
          dirty = false
          return
        }
        pending = { attrs: nextAttrs, version, part, props: currentSlotProps }
        void handle.update()
      },
      slotProps
    )
  }

  if (isBrowser) {
    handle.addEventListener("insert", (event) => {
      bindNode(event.node)
      if (currentPart && currentInstance) {
        syncSub(currentInstance, currentPart, currentSlotProps, false)
        const direct = directNames(currentPart)
        if (
          renderVersion(currentInstance) === lastVersion &&
          (!direct || direct.length === 0) &&
          cached
        ) {
          dirty = false
        } else {
          dirty = true
          cached = undefined
        }
      } else {
        dirty = true
        cached = undefined
      }
    })

    handle.addEventListener("remove", () => {
      unsubscribe?.()
      unbind?.()
      unsubscribe = unbind = boundPart = boundNode = undefined
      currentPart = currentInstance = lastAttrs = cached = pending = undefined
      dirty = true
      onRemove?.()
    })
  }

  return (
    instance: PrimitiveInstance,
    slotProps: Record<string, unknown>,
    hostProps: ElementProps
  ) => {
    if (
      isBrowser &&
      boundNode &&
      unsubscribe &&
      !dirty &&
      cached &&
      instance === currentInstance &&
      sameProps(slotProps, cached.slotProps) &&
      hostProps.class === cached.cls &&
      hostProps.className === cached.clsName &&
      hostProps.style === cached.style &&
      !hasOtherHostProps(hostProps)
    ) {
      return createElement(handle.element, cached.props)
    }

    currentSlotProps = slotProps
    useFeature(instance, feature)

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
      pending &&
      pending.version === version &&
      pending.part === part &&
      pending.props === slotProps
        ? pending.attrs
        : partAttrs(part, slotProps)
    pending = undefined
    lastAttrs = rawAttrs
    lastVersion = version

    if (isBrowser && boundNode) {
      if (partChanged) {
        bindNode(boundNode)
      }
      syncSub(instance, part, slotProps, partChanged)
    }

    const direct = part.el ? directNames(part) : undefined
    const otherHostProps = hasOtherHostProps(hostProps)
    const resultProps =
      !otherHostProps &&
      !direct &&
      rawAttrs.class === undefined &&
      rawAttrs.style === undefined
        ? rawAttrs
        : buildSlotProps(rawAttrs, hostProps, direct, hasHostId, otherHostProps)

    if (!otherHostProps) {
      cached = {
        props: resultProps,
        slotProps,
        cls: hostProps.class,
        clsName: hostProps.className,
        style: hostProps.style,
      }
      if (boundNode) {
        dirty = false
      }
    }

    return createElement(handle.element, resultProps)
  }
}

function createBoundSlotMixin(slotName: string, feature?: Feature) {
  return createMixin<
    HTMLElement,
    [instance: PrimitiveInstance, slotProps: Record<string, unknown>],
    ElementProps
  >((handle) => createSlotRuntime(handle, slotName, feature))
}

function createRootMixin<P extends Primitive>(primitive: P) {
  const rawMixin = createMixin<
    HTMLElement,
    [options: Record<string, unknown>],
    ElementProps
  >((handle) => {
    const ownId = `ui-sdk-${handle.id}`
    let instance: PrimitiveInstance | undefined
    let lastOptions: Record<string, unknown> | undefined
    const render = createSlotRuntime(handle, "root", undefined, () => {
      instance?.destroy()
      instance = lastOptions = undefined
    })

    return (options, hostProps) => {
      if (!instance) {
        lastOptions = { ...options }
        instance = primitive({ ...options, id: ownId })
      } else if (!lastOptions || !sameProps(lastOptions, options)) {
        lastOptions = { ...options }
        instance.setOptions({ ...options, id: ownId })
      }
      return render(instance, options, hostProps)
    }
  })

  return ((options?: Record<string, unknown>) =>
    rawMixin(options ?? empty)) as unknown as SlotMixin<
    PropsOf<P, "root" & SlotName<P>> & Partial<OptionsOf<P>>
  >
}

type InternalBehavior = {
  _signal: AbortSignal | undefined
  _bus: ListenerBus | undefined
  _mix: Record<string, unknown> | undefined
  instance: PrimitiveInstance
}

type SlotViewInternal = {
  _instance: PrimitiveInstance
  _props: Record<string, unknown>
}

const reservedKeys = new Set([
  "present",
  "state",
  "prototype",
  "arguments",
  "caller",
])

function attachStateGetters(
  target: object,
  sample: unknown,
  readState: (self: any) => Record<string, unknown>
) {
  if (!sample || typeof sample !== "object") {
    return
  }
  for (const key of Object.keys(sample)) {
    if (reservedKeys.has(key)) {
      continue
    }
    Object.defineProperty(target, key, {
      enumerable: true,
      configurable: true,
      get() {
        return readState(this)[key]
      },
    })
  }
}

function defineSlotMembers(
  proto: Record<string, unknown>,
  mixProto: Record<string, unknown>,
  slotName: string,
  keyed: boolean,
  feature?: Feature
) {
  const name = camel(slotName)
  const rawMixin = createBoundSlotMixin(slotName, feature)

  Object.defineProperty(mixProto, name, {
    enumerable: true,
    configurable: true,
    get(this: { _instance: PrimitiveInstance }) {
      const instance = this._instance
      const fn = (a?: unknown, b?: unknown) =>
        rawMixin(instance, normalizeSlotProps(a, b))
      Object.defineProperty(this, name, {
        value: fn,
        enumerable: true,
        configurable: true,
      })
      return fn
    },
  })

  const viewProto: Record<string, unknown> = {}
  let keysReady = false

  Object.defineProperties(viewProto, {
    present: {
      enumerable: true,
      configurable: true,
      get(this: SlotViewInternal) {
        return isPresent(this._instance.part(slotName, this._props), this._props)
      },
    },
    state: {
      enumerable: true,
      configurable: true,
      get(this: SlotViewInternal) {
        return partState(this._instance.part(slotName, this._props), this._props)
      },
    },
  })

  Object.defineProperty(proto, name, {
    enumerable: true,
    configurable: true,
    get(this: InternalBehavior) {
      const instance = this.instance
      let cache: Map<string, SlotViewInternal> | undefined

      const makeView = (props: Record<string, unknown>) => {
        useFeature(instance, feature)
        if (!keysReady) {
          keysReady = true
          attachStateGetters(
            viewProto,
            partState(instance.part(slotName, props), props),
            (v: SlotViewInternal) =>
              partState(
                v._instance.part(slotName, v._props),
                v._props
              ) as Record<string, unknown>
          )
        }
        const view = Object.create(viewProto) as SlotViewInternal
        view._instance = instance
        view._props = props
        return view
      }

      const lookup = (a?: unknown, b?: unknown) => {
        if (b === undefined && typeof a === "string") {
          cache ??= new Map()
          let view = cache.get(a)
          if (!view) {
            view = makeView({ value: a })
            cache.set(a, view)
          }
          return view
        }
        return makeView(normalizeSlotProps(a, b))
      }

      if (!keyed) {
        useFeature(instance, feature)
        const readDefault = () =>
          partState(
            instance.part(slotName, empty),
            empty
          ) as Record<string, unknown>
        Object.defineProperties(lookup, {
          present: {
            enumerable: true,
            configurable: true,
            get: () => isPresent(instance.part(slotName, empty), empty),
          },
          state: {
            enumerable: true,
            configurable: true,
            get: readDefault,
          },
        })
        attachStateGetters(lookup, readDefault(), readDefault)
      }

      Object.defineProperty(this, name, {
        value: lookup,
        enumerable: true,
        configurable: true,
      })
      return lookup
    },
  })
}

function getBus(self: InternalBehavior) {
  if (!self._bus) {
    self._bus = createListenerBus(self.instance, self._signal)
    buses.set(self.instance, self._bus)
  }
  return self._bus
}

function createPrimitiveFactory<
  P extends Primitive,
  Extra extends ExtraSlotProps = {},
>(primitive: P, config?: FactoryConfig<Extra>) {
  const { slots } = schemaOf(primitive)
  const proto: Record<string, unknown> = {}
  const mixProto: Record<string, unknown> = {}

  for (const [slotName, slotProps] of Object.entries(slots)) {
    const keyed =
      "value" in slotProps || "itemKey" in slotProps || "index" in slotProps
    defineSlotMembers(proto, mixProto, slotName, keyed)
  }

  if (config?.features) {
    for (const [slotName, feature] of Object.entries(config.features)) {
      if (feature) {
        defineSlotMembers(proto, mixProto, slotName, true, feature)
      }
    }
  }

  Object.defineProperties(proto, {
    mix: {
      get(this: InternalBehavior) {
        if (!this._mix) {
          const mixObj = Object.create(mixProto) as {
            _instance: PrimitiveInstance
          }
          mixObj._instance = this.instance
          this._mix = mixObj
        }
        return this._mix
      },
    },
    api: {
      get(this: InternalBehavior) {
        return this.instance.api
      },
    },
    state: {
      get(this: InternalBehavior) {
        return this.instance.get()
      },
    },
    open: {
      get:
        "content" in slots
          ? function (this: InternalBehavior) {
              return isPresent(this.instance.part("content", empty), empty)
            }
          : function (this: InternalBehavior) {
              const s = this.instance.get() as Record<string, unknown>
              return "open" in s ? Boolean(s.open) : undefined
            },
    },
  })

  proto.on = function (
    this: InternalBehavior,
    scope: LifecycleScope,
    callbacks: BehaviorCallbacks
  ) {
    return getBus(this).add(scope, callbacks)
  }

  const factory = (scope: LifecycleScope, options?: Record<string, unknown>) => {
    const id = nextScopeId(scope)
    let onChange: (() => void) | undefined
    let onPresent: (() => void) | undefined
    let coreOptions = options ?? empty

    if (options && ("onChange" in options || "onPresent" in options)) {
      const { onChange: change, onPresent: present, ...rest } = options
      onChange = change as (() => void) | undefined
      onPresent = present as (() => void) | undefined
      coreOptions = rest
    }

    const instance = primitive({ ...coreOptions, id }) as ReturnType<P>
    scope?.signal?.addEventListener("abort", () => instance.destroy())

    const behavior = Object.create(proto) as InternalBehavior
    behavior._signal = scope?.signal
    behavior._bus = behavior._mix = undefined
    behavior.instance = instance

    if (onChange || onPresent) {
      getBus(behavior).add(scope, { change: onChange, present: onPresent })
    }

    return behavior as unknown as PrimitiveBehavior<P, Extra>
  }

  factoryCache.set(primitive, factory)
  return factory as unknown as PrimitiveFactory<P, Extra>
}

function createPrimitive<P extends Primitive>(
  scope: LifecycleScope,
  primitive: P,
  ...args: {} extends OptionsOf<P>
    ? [options?: CreateOptions<P>]
    : [options: CreateOptions<P>]
) {
  const factory =
    (factoryCache.get(primitive) as PrimitiveFactory<P> | undefined) ??
    createPrimitiveFactory(primitive)
  return (
    factory as (s: LifecycleScope, o?: CreateOptions<P>) => PrimitiveBehavior<P>
  )(scope, args[0])
}

export {
  createPrimitive,
  createPrimitiveFactory,
  createRootMixin,
  type BehaviorCallbacks,
  type CreateOptions,
  type FactoryConfig,
  type HighlightDetail,
  type LifecycleScope,
  type PrimitiveBehavior,
  type PrimitiveFactory,
  type SlotLookupFn,
  type SlotMixin,
  type SlotView,
}
