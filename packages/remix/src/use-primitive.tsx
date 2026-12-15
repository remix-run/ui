import type * as Core from "@ui-sdk/core"
import * as core from "@ui-sdk/core/renderer"
import {
  createElement,
  createMixin,
  toMixin,
  type ElementProps,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import {
  getAnchor,
  isBrowser,
  nextPartId,
  setAnchor,
  setOptions,
  setup,
  subscribeBehavior,
  subscribePart,
  type Instance,
  type Props,
} from "./bindings"
import {
  createFormInput,
  type FormInputKind,
  type FormInputPropsOf,
} from "./form-input"
import {
  createHost,
  empty,
  type FieldControlMode,
  type PassthroughMode,
  type ToolbarItemMode,
} from "./host"
import type * as T from "./primitive-types"

type Schema = Record<string, Core.PropSpec>
type Parents = Record<string, Props>
const kind = (spec: Core.PropSpec) =>
  typeof spec === "object" ? spec.kind : spec

function identity(schema: Schema, idFrom?: string) {
  const names = Object.keys(schema)
  const ids = names.filter((name) => kind(schema[name]) === "id")
  const key = names.find((name) => kind(schema[name]) === "key")
  function resolve(instance: Instance, props: Props) {
    if (props.id !== undefined) {
      return
    }
    if (key && props[key] !== undefined) {
      const id = (instance.api as T.Internal)?.internal?.keyOf?.(props[key])
      if (id !== undefined) {
        props.id = id
      }
    } else if (idFrom && props[idFrom] != null) {
      props.id = String(props[idFrom])
    }
  }
  function fill(instance: Instance, props: Props) {
    for (const name of ids) {
      props[name] ??= nextPartId(instance)
    }
  }
  return { ids, resolve, fill }
}

const anchorMixin = createMixin<HTMLElement, [Instance], ElementProps>(
  (handle) => {
    let current: Instance | undefined
    let node: HTMLElement | undefined
    function clear() {
      if (current && node && getAnchor(current) === node) {
        setAnchor(current, undefined)
      }
    }
    if (isBrowser) {
      handle.addEventListener("insert", (event) => {
        clear()
        node = event.node
        if (current) {
          setAnchor(current, node)
        }
      })
      handle.addEventListener("remove", () => {
        clear()
        node = undefined
      })
    }
    return (instance: Instance) => {
      if (current !== instance) {
        clear()
        current = instance
        if (node) {
          setAnchor(current, node)
        }
      }
      return createElement(handle.element)
    }
  },
  { ssr: false }
)

type PartConfig = {
  idFrom?: string
  prepare?: (
    props: Props,
    parents: Parents | undefined,
    instance: Instance
  ) => void
  subscribeError?: (props: Props, instance: Instance) => string | undefined
  state?: (base: Props, instance: Instance) => Props
  bind?: (element: HTMLElement, instance: Instance) => (() => void) | void
  popup?: boolean
  fieldControl?: FieldControlMode
  toolbarItem?: ToolbarItemMode
  passthrough?: PassthroughMode
}

type SetupResult = {
  options: Props
  onSetup?: (instance: Instance) => void
}

function createLookup(
  slot: string,
  slots: Record<string, Schema>,
  find: (name: string) => T.LookupPart,
  definition: Instance["types"]["slots"][string],
  feature?: core.Feature,
  config?: PartConfig,
  children?: Record<string, string>
) {
  const schema = slots[slot]
  const { ids, resolve, fill } = identity(schema, config?.idFrom)
  const hasBind = Boolean(definition?.bind)
  const usesAnchor = "anchor" in schema
  const mix = createMixin<HTMLElement, [Instance, Props], ElementProps>(
    (handle) =>
      createHost(
        handle,
        slot,
        hasBind,
        ids,
        config?.bind,
        config?.popup,
        config?.fieldControl,
        config?.toolbarItem,
        usesAnchor,
        config?.passthrough
      )
  )
  const inherited = Object.entries(schema).flatMap(([name, spec]) => {
    if (typeof spec !== "object") {
      return []
    }
    const [from, field = name] = spec.from.split(".")
    const { required } = spec
    const keyed =
      field === "value" &&
      Object.values(slots[from] ?? {}).some((s) => kind(s) === "key")
    return [{ name, from, field: keyed ? "id" : field, required }]
  })
  const { prepare, state: mergeState } = config ?? {}

  function lazyProps(instance: Instance, props: Props) {
    let preview: Props | undefined
    // Let the host assign stable IDs unless a preview actually reads them.
    for (const name of ids) {
      if (props[name] !== undefined) {
        continue
      }
      preview ??= { ...props }
      Object.defineProperty(preview, name, {
        enumerable: true,
        get: () => (props[name] ??= nextPartId(instance)),
      })
    }
    return preview ?? props
  }

  function context(instance: Instance, props: Props) {
    return {
      id: instance.id,
      get api() {
        return instance.api
      },
      props,
      get key() {
        return String(props.id ?? props.value ?? "")
      },
    }
  }

  function readState(
    instance: Instance,
    raw: Props,
    parents: Parents | undefined
  ) {
    const props = lazyProps(instance, raw)
    const get = () => {
      const base = (
        raw === props
          ? core.partState(instance.part(slot, props, true), props)
          : (definition?.state?.(instance.get(), context(instance, props)) ??
            {})
      ) as Props
      return mergeState ? mergeState(base, instance) : base
    }
    return parents ? instance.view(instance.get(), get, parents) : get()
  }

  function readPresent(
    instance: Instance,
    raw: Props,
    parents: Parents | undefined
  ) {
    const props = lazyProps(instance, raw)
    const get = () =>
      raw === props
        ? core.present(instance.part(slot, props, true), props)
        : (definition?.present?.(instance.get(), context(instance, props)) ??
          true)
    return parents ? instance.view(instance.get(), get, parents) : get()
  }

  class View {
    #mixin: T.Mixin
    #instance: Instance
    #props: Props
    #parents?: Parents
    #error?: string
    constructor(
      instance: Instance,
      props: Props,
      mixin: T.Mixin,
      parents?: Parents,
      error?: string
    ) {
      this.#instance = instance
      this.#props = props
      this.#mixin = mixin
      this.#parents = parents
      this.#error = error
    }
    [toMixin]() {
      return this.#mixin
    }
    subscribe(handle: T.UpdateHandle, ...fields: string[]) {
      if (this.#error) {
        throw new Error(this.#error)
      }
      fill(this.#instance, this.#props)
      const part = this.#instance.part(slot, this.#props, true)
      return subscribePart(
        this.#instance,
        handle,
        part.slot,
        part.key,
        {
          readState: (mounted) => {
            if (!mounted) {
              return this.state
            }
            const base = core.partState(mounted) as Props
            return mergeState ? mergeState(base, this.#instance) : base
          },
          readPresent: (mounted) =>
            mounted ? core.present(mounted) : this.present,
        },
        fields
      )
    }
    part(name: string, arg?: unknown, extra?: object) {
      return find(name)(this.#instance, arg, extra, {
        ...this.#parents,
        [slot]: lazyProps(this.#instance, this.#props),
      })
    }
    get state() {
      return readState(this.#instance, this.#props, this.#parents)
    }
    get present() {
      return readPresent(this.#instance, this.#props, this.#parents)
    }
  }
  if (children) {
    for (const [method, child] of Object.entries(children)) {
      if (method in View.prototype || method === "then") {
        throw new Error(`Reserved child method "${method}" on "${slot}".`)
      }
      Object.defineProperty(View.prototype, method, {
        value(this: View, arg?: unknown, extra?: object) {
          return this.part(child, arg, extra)
        },
      })
    }
  }

  const lookup: T.LookupPart = (instance, arg, extra, parents) => {
    let props: Props
    if (arg === undefined) {
      props = {}
    } else if (arg !== null && typeof arg === "object" && !extra) {
      props = { ...arg }
    } else {
      props = { ...extra, value: arg }
      if (schema.id === "id" && typeof arg === "string") {
        props.id ??= arg
      }
    }
    for (const { name, from, field, required } of inherited) {
      if (props[name] !== undefined) {
        continue
      }
      const source =
        parents && Object.hasOwn(parents, from) ? parents[from] : undefined
      if (!source && required) {
        throw new Error(`Use ${slot} inside ${from}.`)
      }
      if (source?.[field] !== undefined) {
        props[name] = source[field]
      }
    }
    prepare?.(props, parents, instance)
    const explicit = props.id !== undefined
    resolve(instance, props)
    const error = explicit
      ? undefined
      : config?.subscribeError?.(props, instance)
    if (feature) {
      instance.use(feature)
    }
    return new View(instance, props, mix(instance, props), parents, error)
  }
  return lookup
}

type WithExtras<
  P,
  Children,
  ContextProps,
  FormInput extends FormInputKind,
> = P &
  (keyof Children extends never ? {} : { children: Children }) &
  ([ContextProps] extends [never] ? {} : { contextProps: ContextProps }) &
  ([FormInput] extends [never]
    ? {}
    : { formInputProps: FormInputPropsOf<FormInput> })

type ResolvedPrimitive<
  P,
  Children,
  ContextProps,
  FormInput extends FormInputKind,
> = keyof Children extends never
  ? [ContextProps] extends [never]
    ? [FormInput] extends [never]
      ? P
      : WithExtras<P, Children, ContextProps, FormInput>
    : WithExtras<P, Children, ContextProps, FormInput>
  : WithExtras<P, Children, ContextProps, FormInput>

function bindPrimitive<
  P extends Core.Primitive,
  const Children extends Partial<
    Record<Core.SlotName<P>, Record<string, Core.SlotName<P>>>
  > = {},
  ContextProps extends object = never,
  const FormInput extends FormInputKind = never,
>(
  primitive: P,
  config?: T.FactoryConfig & {
    children?: Children
    parts?: Partial<Record<Core.SlotName<P>, PartConfig>>
    context?: (
      instance: Instance
    ) => (handle: Handle<ContextProps>) => () => RemixNode
    formInput?: FormInput
    setup?: (scope: T.LifecycleScope, options: Props) => Props | SetupResult
  }
) {
  const schema = core.schemaOf(primitive)
  const callbacks = Object.entries(schema.options)
    .filter(([, spec]) => kind(spec) === "callback")
    .map(([name]) => name)
  const slots = { ...schema.slots }
  const features = new Map<string, core.Feature>()
  for (const feature of config?.features ?? []) {
    for (const [name, def] of Object.entries(feature.slots)) {
      slots[name] = (def as { props?: Schema }).props ?? {}
      features.set(name, feature)
    }
  }
  const lookups = new Map<string, T.LookupPart>()
  const methods: [string, T.LookupPart][] = []
  function find(slot: string) {
    const lookup = lookups.get(slot)
    if (!lookup) {
      throw new Error(`Unknown slot "${slot}".`)
    }
    return lookup
  }
  for (const slot of Object.keys(slots)) {
    const feature = features.get(slot)
    const defs = (feature?.slots ??
      primitive.slots) as Instance["types"]["slots"]
    const lookup = createLookup(
      slot,
      slots,
      find,
      defs[slot],
      feature,
      config?.parts?.[slot as Core.SlotName<P>],
      config?.children?.[slot as Core.SlotName<P>]
    )
    lookups.set(slot, lookup)
    const name = slot.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())
    methods.push([name, lookup])
  }

  const hasAnchor = Object.values(slots).some((s) => "anchor" in s)

  const rootLookup =
    "root" in slots &&
    !config?.children?.root &&
    !Object.values(slots.root).some(
      (spec) => typeof spec === "object" && spec.required
    )
      ? lookups.get("root")
      : undefined

  const factory = (scope: T.LifecycleScope, input: Props = empty) => {
    const resolved = config?.setup?.(scope, input)
    const isResult =
      !!resolved &&
      "options" in resolved &&
      typeof resolved.options === "object" &&
      resolved.options !== null
    const initial = isResult
      ? (resolved as SetupResult).options
      : ((resolved as Props | undefined) ?? input)
    const instance = setup(primitive, scope, initial, callbacks)
    if (isResult) {
      ;(resolved as SetupResult).onSetup?.(instance)
    }
    const behavior = {
      instance,
      get api() {
        return instance.api
      },
      get state() {
        return instance.get()
      },
      setOptions(next: Props) {
        setOptions(instance, next)
      },
      subscribe(handle: T.UpdateHandle) {
        return subscribeBehavior(instance, handle)
      },
      part: (slot: string, arg?: unknown, extra?: object) =>
        find(slot)(instance, arg, extra),
    }
    if (config?.context) {
      const makeContext = config.context
      let Context: unknown
      Object.defineProperty(behavior, "Context", {
        enumerable: true,
        get: () => (Context ??= makeContext(instance)),
      })
    }
    if (config?.formInput) {
      const formInputKind = config.formInput
      let FormInput: unknown
      Object.defineProperty(behavior, "FormInput", {
        enumerable: true,
        get: () =>
          (FormInput ??= createFormInput(formInputKind, instance, find)),
      })
    }
    if (hasAnchor && !Object.hasOwn(behavior, "anchor")) {
      Object.defineProperty(behavior, "anchor", {
        value: () => anchorMixin(instance),
        enumerable: true,
      })
    }
    if (rootLookup) {
      Object.defineProperty(behavior, toMixin, {
        value: () => (rootLookup(instance) as T.SlotView<unknown>)[toMixin](),
      })
    }
    for (const [name, lookup] of methods) {
      if (name !== "then" && !Object.hasOwn(behavior, name)) {
        const value = lookup.bind(null, instance)
        Object.defineProperty(behavior, name, { value, enumerable: true })
      }
    }
    return behavior
  }
  return factory as unknown as T.PrimitiveFactory<
    ResolvedPrimitive<P, Children, ContextProps, FormInput>
  >
}

export { bindPrimitive }
export type { PartConfig }
