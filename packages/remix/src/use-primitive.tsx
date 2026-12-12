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
  type Handle,
  type ElementProps,
  type MixinDescriptor,
  type MixinHandle,
} from "@remix-run/component"

const empty: Record<string, unknown> = Object.freeze({})
const host = { by: "framework", attaches: [] } as const
const isBrowser = typeof document !== "undefined"
const booleanAutocorrect =
  isBrowser &&
  typeof (document.createElement("input") as { autocorrect?: unknown })
    .autocorrect === "boolean"
const scopeCounts = new WeakMap<object, number>()
const factoryCache = new WeakMap<Primitive, unknown>()
const propsVersions = new WeakMap<PrimitiveInstance, number>()
const parsedStyles = new Map<string, Record<string, string>>()

let fallbackId = 0

const camel = (name: string) =>
  name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())

function nextScopeId(scope?: LifecycleScope) {
  if (!scope?.id || scope.id === "ssr-mixin") {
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
    if (i <= 0) {
      continue
    }
    const name = decl.slice(0, i).trim()
    if (!name) {
      continue
    }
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
    if (skip?.includes(k)) {
      continue
    }
    count++
    if (a[k] !== b[k] || !(k in b)) {
      return false
    }
  }
  for (const k in b) {
    if (!skip?.includes(k)) {
      count--
    }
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
    if (a[k] !== b[k] || !(k in b)) {
      return false
    }
  }
  for (const _ in b) {
    count--
  }
  return count === 0
}

function hasCleanAttrs(rawAttrs: Attrs, isTextControl: boolean) {
  for (const k in rawAttrs) {
    if (
      rawAttrs[k] === undefined ||
      k === "class" ||
      k === "style" ||
      k === "checked" ||
      (booleanAutocorrect && k === "autocorrect") ||
      (isTextControl && k === "value")
    ) {
      return false
    }
  }
  return true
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
  if (!isBrowser) {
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
  const base = parseStyle(partStyle)
  if (typeof authorStyle === "string") {
    return { ...base, ...parseStyle(authorStyle) }
  }
  if (authorStyle && typeof authorStyle === "object") {
    return { ...base, ...(authorStyle as Record<string, unknown>) }
  }
  return base
}

function hasAuthoredProp(hostProps: ElementProps, name: string) {
  if (hostProps[name] !== undefined) {
    return true
  }
  for (const k in hostProps) {
    if (k.toLowerCase() === name && hostProps[k] !== undefined) {
      return true
    }
  }
  return false
}

function buildSlotProps(
  rawAttrs: Attrs,
  hostProps: ElementProps,
  hasHostId: boolean,
  otherHostProps: boolean,
  isTextControl: boolean,
  initialValue?: string,
  hadStyle?: boolean
) {
  const yielded = otherHostProps
    ? yieldToAuthor(rawAttrs, (name) => hasAuthoredProp(hostProps, name))
    : rawAttrs
  const next: ElementProps = {}
  for (const k in yielded) {
    const v = yielded[k]
    if (v === undefined || (k === "id" && hasHostId)) {
      continue
    }
    if (k === "class") {
      next.class = hostProps.class ? `${hostProps.class} ${v}` : v
    } else if (k === "style") {
      next.style = mergeStyle(v, hostProps.style)
    } else if (k === "checked") {
      next.defaultChecked = true
    } else if (booleanAutocorrect && k === "autocorrect") {
      next.autocorrect = v === "off" ? false : v === "on" ? true : v
    } else if (isTextControl && k === "value") {
      next.defaultValue = initialValue ?? v
    } else {
      next[k] = v
    }
  }
  if (isBrowser && hadStyle && next.style === undefined && !hostProps.style) {
    next.style = empty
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

/**
 * The handle identity used for server IDs and the signal that ends a binding.
 * @experimental
 */
type LifecycleScope = {
  id?: string
  signal?: AbortSignal
}

/**
 * The keys highlighted before and after a move.
 * @experimental
 */
type HighlightDetail = {
  previous: unknown
  current: unknown
}

/**
 * Listeners for changes to state, mounted parts and the highlighted item.
 * @experimental
 */
type BehaviorCallbacks = {
  change?: () => void
  present?: () => void
  highlight?: (detail: HighlightDetail) => void
}

/**
 * Primitive options plus callbacks that can schedule a Remix render.
 * @experimental
 */
type CreateOptions<P extends Primitive> = OptionsOf<P> & {
  onChange?: () => void
  onPresent?: () => void
}

type CamelCase<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Head}${Capitalize<CamelCase<Tail>>}`
  : S

type ValueOf<Props> = "value" extends keyof Props
  ? Exclude<Props["value"], undefined>
  : never

type ValueShorthand<Props> =
  ValueOf<Props> extends string | number ? ValueOf<Props> : string | number

type ShorthandArgs<Props> =
  {} extends Omit<Props, "value">
    ? [value: ValueShorthand<Props>, props?: Omit<Props, "value">]
    : [value: ValueShorthand<Props>, props: Omit<Props, "value">]

/**
 * Build a mixin for a part from its props or value.
 * @experimental
 */
type SlotMixin<Props> = [ValueOf<Props>] extends [never]
  ? {} extends Props
    ? (props?: Props) => MixinDescriptor<HTMLElement, any, ElementProps>
    : (props: Props) => MixinDescriptor<HTMLElement, any, ElementProps>
  : {} extends Props
    ? {
        (props?: Props): MixinDescriptor<HTMLElement, any, ElementProps>
        (
          ...args: ShorthandArgs<Props>
        ): MixinDescriptor<HTMLElement, any, ElementProps>
      }
    : {
        (props: Props): MixinDescriptor<HTMLElement, any, ElementProps>
        (
          ...args: ShorthandArgs<Props>
        ): MixinDescriptor<HTMLElement, any, ElementProps>
      }

/**
 * Live state and presence for a single part. Reading it does not schedule a render.
 * @experimental
 */
type SlotView<State> = Readonly<State> & {
  readonly present: boolean
  readonly state: Readonly<State>
}

/**
 * Read the state and presence of a part by its props or value.
 * @experimental
 */
type SlotLookupFn<Props, State> = [ValueOf<Props>] extends [never]
  ? {} extends Props
    ? SlotView<State> & ((props?: Props) => SlotView<State>)
    : (props: Props) => SlotView<State>
  : {} extends Props
    ? SlotView<State> & {
        (props?: Props): SlotView<State>
        (...args: ShorthandArgs<Props>): SlotView<State>
      }
    : {
        (props: Props): SlotView<State>
        (...args: ShorthandArgs<Props>): SlotView<State>
      }

type SlotMixins<P extends Primitive> = {
  [S in SlotName<P> as CamelCase<S & string>]: SlotMixin<PropsOf<P, S>>
}

type SlotLookups<P extends Primitive> = {
  [S in SlotName<P> as CamelCase<S & string>]: SlotLookupFn<
    PropsOf<P, S>,
    StateOf<P, S>
  >
}

type HasOpen<P extends Primitive> = TypesOf<P>["state"] extends {
  open: boolean
}
  ? true
  : false

type OpenField<P extends Primitive> =
  HasOpen<P> extends true ? { readonly open: boolean } : {}

/**
 * State, actions, part lookups and mixins shared by the parts of one primitive.
 * @experimental
 */
type PrimitiveBehavior<P extends Primitive> = SlotLookups<P> &
  OpenField<P> & {
    readonly mix: SlotMixins<P>
    readonly instance: ReturnType<P>
    readonly api: TypesOf<P>["api"]
    readonly state: TypesOf<P>["state"]
    on: (scope: LifecycleScope, callbacks: BehaviorCallbacks) => () => void
  }

/**
 * A setup function that creates one behavior per handle and options pair.
 * @experimental
 */
type PrimitiveFactory<P extends Primitive> =
  {} extends OptionsOf<P>
    ? (
        scope: LifecycleScope,
        options?: CreateOptions<P>
      ) => PrimitiveBehavior<P>
    : (scope: LifecycleScope, options: CreateOptions<P>) => PrimitiveBehavior<P>

/**
 * Optional features to install when a part first uses them.
 * @experimental
 */
type FactoryConfig = {
  features?: readonly Feature[]
}

type ListenerBus = ReturnType<typeof createListenerBus>

const presenceKeys = [
  "mounted",
  "open",
  "prepared",
  "exiting",
  "kept",
  "presentation",
  "expanded",
  "value",
] as const

function presenceChanged(
  before: Record<string, unknown>,
  next: Record<string, unknown>,
  trackedKeys: readonly string[]
) {
  if (trackedKeys.length === 0) {
    return true
  }
  for (let i = 0; i < trackedKeys.length; i++) {
    const k = trackedKeys[i]
    if (before[k] !== next[k]) {
      return true
    }
  }
  return false
}

function createListenerBus(
  instance: PrimitiveInstance,
  ownerSignal?: AbortSignal
) {
  const change: (() => void)[] = []
  const present: (() => void)[] = []
  const highlight: ((detail: HighlightDetail) => void)[] = []
  let unsub: (() => void) | undefined
  let prev = instance.get() as Record<string, unknown>
  const trackedKeys = presenceKeys.filter((k) => k in prev)

  function ensureSubscribed() {
    if (unsub || !isBrowser || ownerSignal?.aborted) {
      return
    }
    prev = instance.get() as Record<string, unknown>
    unsub = (
      instance.subscribe as (
        listener: (liveOnly?: boolean) => void
      ) => () => void
    )((liveOnly) => {
      const next = instance.get() as Record<string, unknown>
      const before = prev
      prev = next

      if (highlight.length > 0 && before.highlighted !== next.highlighted) {
        const detail = {
          previous: before.highlighted,
          current: next.highlighted,
        }
        const snap = highlight.slice()
        for (let i = 0; i < snap.length; i++) {
          snap[i](detail)
        }
      }
      if (liveOnly) {
        return
      }
      if (present.length > 0 && presenceChanged(before, next, trackedKeys)) {
        const snap = present.slice()
        for (let i = 0; i < snap.length; i++) {
          snap[i]()
        }
      }
      if (change.length > 0) {
        const snap = change.slice()
        for (let i = 0; i < snap.length; i++) {
          snap[i]()
        }
      }
    })
    ownerSignal?.addEventListener(
      "abort",
      () => {
        unsub?.()
        unsub = undefined
        change.length = present.length = highlight.length = 0
      },
      { once: true }
    )
  }

  function drop<T>(list: T[], fn: T) {
    const i = list.indexOf(fn)
    if (i !== -1) {
      list.splice(i, 1)
    }
  }

  return {
    add(scope: LifecycleScope | undefined, callbacks: BehaviorCallbacks) {
      const { change: onC, present: onP, highlight: onH } = callbacks
      if (
        !isBrowser ||
        ownerSignal?.aborted ||
        scope?.signal?.aborted ||
        (!onC && !onP && !onH)
      ) {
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
        scope?.signal?.removeEventListener("abort", stop)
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
  propsVer: number
}

function resolveKeyProps(
  instance: PrimitiveInstance,
  slotName: string,
  slotProps: Record<string, unknown>,
  needsId: boolean,
  needsKey: boolean,
  fallbackPartId: string
) {
  if (slotProps.id !== undefined) {
    return slotProps
  }
  if (needsKey && slotProps.value !== undefined) {
    const internal = (
      instance.api as { internal?: { keyOf?: (v: unknown) => string } }
    )?.internal
    if (internal?.keyOf) {
      return { ...slotProps, id: internal.keyOf(slotProps.value) }
    }
  }
  if (slotProps.value === undefined) {
    if (slotProps.page !== undefined) {
      return { ...slotProps, id: String(slotProps.page) }
    }
    // An item's index is its position, not a value an agent can select.
    if (slotName !== "item" && slotProps.index !== undefined) {
      return { ...slotProps, id: String(slotProps.index) }
    }
    if (slotProps.channel !== undefined) {
      return { ...slotProps, id: String(slotProps.channel) }
    }
    if (needsId && fallbackPartId) {
      return { ...slotProps, id: fallbackPartId }
    }
  }
  return slotProps
}

type PartObserver = (part: Part, props: Record<string, unknown>) => void

function createSlotRuntime(
  handle: MixinHandle<HTMLElement, ElementProps>,
  slotName: string,
  slotSchema: Record<string, unknown> | undefined,
  feature?: Feature,
  onRemove?: () => void
) {
  const needsId = slotSchema?.id === "id"
  const needsKey = slotSchema?.value === "key"
  const fallbackPartId = needsId ? `p-${handle.id}` : ""

  let observe: PartObserver | undefined
  let currentInstance: PrimitiveInstance | undefined
  let currentPart: Part | undefined
  let currentSlotProps: Record<string, unknown> = empty
  let subSlotProps: Record<string, unknown> | undefined
  let currentKeys: string | undefined
  let lastVersion = -1
  let lastAttrs: Attrs | undefined
  let cached: SlotCache | undefined
  let dirty = true
  let pending:
    | {
        attrs: Attrs
        version: number
        part: Part
        props: Record<string, unknown>
      }
    | undefined
  let unsubscribe: (() => void) | undefined
  let boundNode: HTMLElement | undefined
  let boundPart: Part | undefined
  let unbind: (() => void) | undefined
  let hasInitialValue = false
  let initialValue: string | undefined
  let hadStyle = false

  function bindNode(node: HTMLElement) {
    if (!currentPart) {
      boundNode = node
      return
    }
    if (boundNode === node && boundPart === currentPart && unbind) {
      return
    }
    unbind?.()
    boundNode = node
    boundPart = currentPart
    unbind = bind(currentPart, node, host)
  }

  function syncSub(
    instance: PrimitiveInstance,
    part: Part,
    slotProps: Record<string, unknown>,
    partChanged: boolean
  ) {
    if (unsubscribe) {
      if (!partChanged && subSlotProps && sameProps(slotProps, subSlotProps)) {
        return
      }
      const prevKeys =
        currentKeys ?? (subSlotProps ? selectedKeys(part, subSlotProps) : "")
      const nextKeys = selectedKeys(part, slotProps)
      if (!partChanged && nextKeys === prevKeys) {
        subSlotProps = slotProps
        currentKeys = nextKeys
        return
      }
      unsubscribe()
      currentKeys = nextKeys
    } else {
      currentKeys = undefined
    }
    subSlotProps = slotProps
    unsubscribe = subscribe(
      part,
      (liveOnly) => {
        observe?.(part, currentSlotProps)
        if (liveOnly) {
          return
        }
        const version = renderVersion(instance)
        if (version === lastVersion) {
          return
        }
        lastVersion = version
        const applyUpdate = () => {
          const nextAttrs = partAttrs(part, currentSlotProps)
          if (lastAttrs && sameAttrs(nextAttrs, lastAttrs, directNames(part))) {
            return
          }
          dirty = true
          pending = {
            attrs: nextAttrs,
            version: renderVersion(instance),
            part,
            props: currentSlotProps,
          }
          void handle.update()
        }
        if (!isPresent(part, currentSlotProps)) {
          queueMicrotask(() => {
            if (boundNode?.isConnected && currentPart === part) {
              applyUpdate()
            }
          })
          return
        }
        applyUpdate()
      },
      slotProps
    )
  }

  if (isBrowser) {
    handle.addEventListener("insert", (event) => {
      bindNode(event.node)
      if (!currentPart || !currentInstance) {
        dirty = true
        cached = undefined
        return
      }
      syncSub(currentInstance, currentPart, currentSlotProps, false)
      observe?.(currentPart, currentSlotProps)
      const version = renderVersion(currentInstance)
      if (version === lastVersion) {
        if (cached) {
          dirty = false
        }
        return
      }
      lastVersion = version
      const nextAttrs = partAttrs(currentPart, currentSlotProps)
      if (
        lastAttrs &&
        sameAttrs(nextAttrs, lastAttrs, directNames(currentPart))
      ) {
        if (cached) {
          dirty = false
        }
        return
      }
      dirty = true
      cached = undefined
      pending = {
        attrs: nextAttrs,
        version,
        part: currentPart,
        props: currentSlotProps,
      }
      void handle.update()
    })

    handle.addEventListener("remove", () => {
      unsubscribe?.()
      unbind?.()
      unsubscribe = unbind = boundPart = boundNode = undefined
      currentPart = currentInstance = lastAttrs = cached = pending = undefined
      currentSlotProps = empty
      subSlotProps = currentKeys = undefined
      lastVersion = -1
      dirty = true
      hasInitialValue = false
      initialValue = undefined
      hadStyle = false
      observe = undefined
      onRemove?.()
    })
  }

  return (
    instance: PrimitiveInstance,
    rawSlotProps: Record<string, unknown>,
    hostProps: ElementProps,
    prePart?: Part,
    onState?: PartObserver
  ) => {
    observe = onState
    const slotProps = prePart
      ? rawSlotProps
      : resolveKeyProps(
          instance,
          slotName,
          rawSlotProps,
          needsId,
          needsKey,
          fallbackPartId
        )
    const propsVer = propsVersions.get(instance) ?? 0
    if (
      isBrowser &&
      boundNode &&
      unsubscribe &&
      !dirty &&
      cached &&
      instance === currentInstance &&
      cached.propsVer === propsVer &&
      sameProps(slotProps, cached.slotProps) &&
      hostProps.class === cached.cls &&
      hostProps.className === cached.clsName &&
      !hasOtherHostProps(hostProps)
    ) {
      return createElement(handle.element, cached.props)
    }

    if (
      currentInstance === instance &&
      !sameProps(slotProps, currentSlotProps)
    ) {
      propsVersions.set(instance, propsVer + 1)
    }
    currentSlotProps = slotProps
    if (!prePart) {
      useFeature(instance, feature)
    }

    const part = prePart ?? instance.part(slotName, slotProps)
    const partChanged = part !== currentPart
    currentPart = part
    currentInstance = instance

    if (isBrowser && boundNode) {
      if (partChanged) {
        bindNode(boundNode)
      }
      syncSub(instance, part, slotProps, partChanged)
    }

    const hasHostId = Boolean(hostProps.id)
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

    const otherHostProps = hasOtherHostProps(hostProps)
    const isTextControl =
      rawAttrs.value !== undefined &&
      rawAttrs.type !== "checkbox" &&
      rawAttrs.type !== "radio" &&
      rawAttrs.role !== "combobox" &&
      rawAttrs.role !== "meter" &&
      rawAttrs.role !== "progressbar" &&
      rawAttrs.role !== "option" &&
      Boolean(
        (
          part as {
            owner?: { slots?: Record<string, { bind?: unknown }> }
          }
        ).owner?.slots?.[slotName]?.bind
      )
    if (isTextControl && !hasInitialValue) {
      hasInitialValue = true
      initialValue = rawAttrs.value
    }
    if (rawAttrs.style !== undefined) {
      hadStyle = true
    }
    const resultProps =
      !otherHostProps && !hadStyle && hasCleanAttrs(rawAttrs, isTextControl)
        ? rawAttrs
        : buildSlotProps(
            rawAttrs,
            hostProps,
            hasHostId,
            otherHostProps,
            isTextControl,
            initialValue,
            hadStyle
          )

    if (!otherHostProps) {
      cached = {
        props: resultProps,
        slotProps,
        cls: hostProps.class,
        clsName: hostProps.className,
        propsVer: propsVersions.get(instance) ?? 0,
      }
      if (boundNode) {
        dirty = false
      }
    } else {
      cached = undefined
      dirty = true
    }

    return createElement(handle.element, resultProps)
  }
}

function createBoundSlotMixin(
  slotName: string,
  slotSchema: Record<string, unknown> | undefined,
  feature?: Feature
) {
  return createMixin<
    HTMLElement,
    [
      instance: PrimitiveInstance,
      slotProps: Record<string, unknown>,
      prePart: Part | undefined,
      onState: PartObserver | undefined,
    ],
    ElementProps
  >((handle) => {
    const run = createSlotRuntime(handle, slotName, slotSchema, feature)
    return (instance, slotProps, prePart, onState, hostProps) =>
      run(instance, slotProps, hostProps, prePart, onState)
  })
}

/**
 * Call once in setup. Attach `mix` to the part and read `value` in render. The handle updates when the selected value changes.
 * @experimental
 */
function usePart<P extends Primitive, S extends SlotName<P>, T>(
  handle: Pick<Handle, "signal" | "update">,
  behavior: PrimitiveBehavior<P>,
  slot: S,
  props: PropsOf<P, S>,
  select: (state: Readonly<StateOf<P, S>>) => T
) {
  const name = camel(slot as string)
  const mix = (
    behavior.mix as Record<
      string,
      (
        props: PropsOf<P, S>,
        value: undefined,
        observe: PartObserver
      ) => ReturnType<ReturnType<typeof createBoundSlotMixin>>
    >
  )[name]
  const descriptor = mix(props, undefined, observe)
  const [, resolved, part] = descriptor.args
  const state = part
    ? partState(part, resolved)
    : (
        behavior as Record<
          string,
          (props: PropsOf<P, S>) => SlotView<StateOf<P, S>>
        >
      )[name](props).state
  let value = select(state as StateOf<P, S>)
  function observe(part: Part, resolved: Record<string, unknown>) {
    if (handle.signal.aborted) {
      return
    }
    const next = select(partState(part, resolved) as StateOf<P, S>)
    if (!Object.is(next, value)) {
      value = next
      void handle.update()
    }
  }
  return {
    mix: descriptor as MixinDescriptor<HTMLElement, any, ElementProps>,
    get value() {
      return value
    },
  }
}

/**
 * Bind a single-element primitive directly to its host with `mix`.
 * @experimental
 */
function createRootMixin<P extends Primitive>(primitive: P) {
  const rootSchema = schemaOf(primitive).slots.root as
    Record<string, unknown> | undefined
  const rawMixin = createMixin<
    HTMLElement,
    [options: Record<string, unknown>],
    ElementProps
  >((handle) => {
    const ownId = nextScopeId(handle)
    let instance: PrimitiveInstance | undefined
    let lastOptions: Record<string, unknown> | undefined
    let updatingOptions = false
    const render = createSlotRuntime(
      handle,
      "root",
      rootSchema,
      undefined,
      () => {
        instance?.destroy()
        instance = lastOptions = undefined
      }
    )

    return (options, hostProps) => {
      if (!instance) {
        lastOptions = { ...options }
        instance = primitive({ ...options, id: ownId })
      } else if (
        !updatingOptions &&
        (!lastOptions || !sameProps(lastOptions, options))
      ) {
        lastOptions = { ...options }
        updatingOptions = true
        try {
          instance.setOptions({ ...options, id: ownId })
        } finally {
          updatingOptions = false
        }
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

const nonOptionalKeyProps = new Set([
  "segment",
  "position",
  "group",
  "page",
  "token",
  "time",
  "itemKey",
])

function readPart(
  instance: PrimitiveInstance,
  slotName: string,
  props: Record<string, unknown>,
  needsKey: boolean
) {
  const resolved = resolveKeyProps(
    instance,
    slotName,
    props,
    false,
    needsKey,
    ""
  )
  const part = (
    instance.part as (
      slot: string,
      props?: Record<string, unknown>,
      rendering?: boolean
    ) => Part
  )(slotName, resolved, true)
  if (resolved !== empty && !part.el && part.props === empty) {
    part.props = resolved
  }
  const effective =
    resolved === empty && part.props
      ? (part.props as Record<string, unknown>)
      : resolved
  return { part, props: effective }
}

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
  slotSchema: Record<string, unknown> | undefined,
  feature?: Feature
) {
  const name = camel(slotName)
  const needsId = slotSchema?.id === "id"
  const needsKey = slotSchema?.value === "key"
  const skipDefaultRead = slotSchema
    ? slotSchema.text === "string" ||
      Object.keys(slotSchema).some((k) => nonOptionalKeyProps.has(k))
    : false
  const rawMixin = createBoundSlotMixin(slotName, slotSchema, feature)

  Object.defineProperty(mixProto, name, {
    enumerable: true,
    configurable: true,
    get(this: object) {
      const instance = mixInstances.get(this)!
      const keyOf = needsKey
        ? (instance.api as { internal?: { keyOf?: (v: unknown) => string } })
            ?.internal?.keyOf
        : undefined
      const partFn = instance.part as (
        slot: string,
        props?: Record<string, unknown>,
        rendering?: boolean
      ) => Part
      const fn = (a?: unknown, b?: unknown, onState?: PartObserver) => {
        if (b === undefined && typeof a === "string") {
          const resolved = keyOf ? { value: a, id: keyOf(a) } : { value: a }
          useFeature(instance, feature)
          return rawMixin(
            instance,
            resolved,
            partFn(slotName, resolved),
            onState
          )
        }
        const props = normalizeSlotProps(a, b)
        if (!needsId || props.id !== undefined || props.value !== undefined) {
          useFeature(instance, feature)
          const resolved = resolveKeyProps(
            instance,
            slotName,
            props,
            false,
            needsKey,
            ""
          )
          return rawMixin(
            instance,
            resolved,
            partFn(slotName, resolved),
            onState
          )
        }
        return rawMixin(instance, props, undefined, onState)
      }
      Object.defineProperty(this, name, {
        value: fn,
        enumerable: true,
        configurable: true,
      })
      return fn
    },
  })

  class SlotViewImpl {
    _instance: PrimitiveInstance
    _props: Record<string, unknown>
    constructor(instance: PrimitiveInstance, props: Record<string, unknown>) {
      this._instance = instance
      this._props = props
    }
  }
  const viewProto = SlotViewImpl.prototype as unknown as Record<string, unknown>
  let keysReady = false

  Object.defineProperties(viewProto, {
    present: {
      enumerable: true,
      configurable: true,
      get(this: SlotViewInternal) {
        const part = (
          this._instance.part as (
            slot: string,
            props?: Record<string, unknown>,
            rendering?: boolean
          ) => Part
        )(slotName, this._props, true)
        if (this._props !== empty && !part.el && part.props === empty) {
          part.props = this._props
        }
        return isPresent(
          part,
          this._props === empty && part.props
            ? (part.props as Record<string, unknown>)
            : this._props
        )
      },
    },
    state: {
      enumerable: true,
      configurable: true,
      get(this: SlotViewInternal) {
        const part = (
          this._instance.part as (
            slot: string,
            props?: Record<string, unknown>,
            rendering?: boolean
          ) => Part
        )(slotName, this._props, true)
        if (this._props !== empty && !part.el && part.props === empty) {
          part.props = this._props
        }
        return partState(
          part,
          this._props === empty && part.props
            ? (part.props as Record<string, unknown>)
            : this._props
        )
      },
    },
  })

  Object.defineProperty(proto, name, {
    enumerable: true,
    configurable: true,
    get(this: InternalBehavior) {
      const instance = this.instance
      const keyOf = needsKey
        ? (instance.api as { internal?: { keyOf?: (v: unknown) => string } })
            ?.internal?.keyOf
        : undefined
      let cache: Map<string, SlotViewInternal> | undefined

      const makeView = (props: Record<string, unknown>) => {
        if (feature) {
          useFeature(instance, feature)
        }
        if (!keysReady) {
          const { part, props: effective } = readPart(
            instance,
            slotName,
            props,
            needsKey
          )
          const sample = partState(part, effective)
          attachStateGetters(viewProto, sample, (v: SlotViewInternal) => {
            const r = readPart(v._instance, slotName, v._props, needsKey)
            return partState(r.part, r.props) as Record<string, unknown>
          })
          keysReady = true
        }
        return new SlotViewImpl(instance, props) as unknown as SlotViewInternal
      }

      const lookup = (a?: unknown, b?: unknown) => {
        if (b === undefined && typeof a === "string") {
          cache ??= new Map()
          let view = cache.get(a)
          if (!view) {
            if (cache.size >= 4096) {
              cache.clear()
            }
            view = makeView(keyOf ? { value: a, id: keyOf(a) } : { value: a })
            cache.set(a, view)
          }
          return view
        }
        return makeView(
          resolveKeyProps(
            instance,
            slotName,
            normalizeSlotProps(a, b),
            false,
            needsKey,
            ""
          )
        )
      }

      if (!skipDefaultRead) {
        useFeature(instance, feature)
        const readDefault = () => {
          const { part, props } = readPart(instance, slotName, empty, needsKey)
          return partState(part, props) as Record<string, unknown>
        }
        Object.defineProperties(lookup, {
          present: {
            enumerable: true,
            configurable: true,
            get() {
              const { part, props } = readPart(
                instance,
                slotName,
                empty,
                needsKey
              )
              return isPresent(part, props)
            },
          },
          state: {
            enumerable: true,
            configurable: true,
            get: readDefault,
          },
        })
        try {
          attachStateGetters(lookup, readDefault(), readDefault)
        } catch {
          // Slot requires specific props to compute state; callers will pass them.
        }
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

const mixInstances = new WeakMap<object, PrimitiveInstance>()
const behaviorMeta = new WeakMap<
  object,
  { signal?: AbortSignal; bus?: ListenerBus; mix?: object }
>()

function getBus(self: InternalBehavior) {
  const meta = behaviorMeta.get(self)!
  if (!meta.bus) {
    meta.bus = createListenerBus(self.instance, meta.signal)
  }
  return meta.bus
}

// A getter created inside the first setup can keep its instance alive.
function isOpen(this: InternalBehavior) {
  const state = this.instance.get() as Record<string, unknown>
  return "mounted" in state
    ? Boolean(state.mounted || state.open || state.prepared)
    : Boolean(state.open)
}

/**
 * Define a reusable setup function for a primitive and its optional parts.
 * @experimental
 */
function createPrimitiveFactory<P extends Primitive>(
  primitive: P,
  config?: FactoryConfig
) {
  const { slots } = schemaOf(primitive)
  const proto: Record<string, unknown> = {}
  const mixProto: Record<string, unknown> = {}

  for (const [slotName, slotSchema] of Object.entries(slots)) {
    defineSlotMembers(
      proto,
      mixProto,
      slotName,
      slotSchema as Record<string, unknown>
    )
  }

  if (config?.features) {
    for (const feature of config.features) {
      for (const [slotName, def] of Object.entries(feature.slots)) {
        defineSlotMembers(
          proto,
          mixProto,
          slotName,
          (def as { props?: Record<string, unknown> }).props,
          feature
        )
      }
    }
  }

  Object.defineProperties(proto, {
    mix: {
      get(this: InternalBehavior) {
        const meta = behaviorMeta.get(this)!
        if (!meta.mix) {
          const mixObj = Object.create(mixProto) as object
          mixInstances.set(mixObj, this.instance)
          meta.mix = mixObj
        }
        return meta.mix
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
  })

  proto.on = function (
    this: InternalBehavior,
    scope: LifecycleScope,
    callbacks: BehaviorCallbacks
  ) {
    return getBus(this).add(scope, callbacks)
  }

  let openChecked = false

  const factory = (
    scope: LifecycleScope,
    options?: Record<string, unknown>
  ) => {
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
    if (!openChecked) {
      openChecked = true
      const initial = instance.get() as Record<string, unknown>
      if (typeof initial.open === "boolean") {
        Object.defineProperty(proto, "open", { get: isOpen })
      }
    }

    const signal = scope?.signal
    if (signal?.aborted) {
      instance.destroy()
    } else {
      signal?.addEventListener("abort", () => instance.destroy(), {
        once: true,
      })
    }

    const behavior = Object.create(proto) as InternalBehavior
    behavior.instance = instance
    behaviorMeta.set(behavior, { signal })

    if ((onChange || onPresent) && !signal?.aborted) {
      getBus(behavior).add(scope, { change: onChange, present: onPresent })
    }

    return behavior as unknown as PrimitiveBehavior<P>
  }

  if (config?.features || !factoryCache.has(primitive)) {
    factoryCache.set(primitive, factory)
  }
  return factory as unknown as PrimitiveFactory<P>
}

/**
 * Bind a core primitive to a handle and release it when the handle aborts.
 * @experimental
 */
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
  usePart,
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
