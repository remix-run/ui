import type {
  OptionsOf,
  PopupController,
  Primitive,
  PrimitiveInstance,
  PropsOf,
  SlotName,
  StateOf,
  TypesOf,
} from "@ui-sdk/core"
import type { Feature, PrimitiveGeneric } from "@ui-sdk/core/renderer"
import type * as Remix from "@remix-run/component"

/** A Remix handle that can schedule updates and release subscriptions on abort. @experimental */
type UpdateHandle = Pick<Remix.Handle, "signal" | "update"> &
  Partial<Pick<Remix.Handle, "id" | "queueTask">>

type Internal = {
  internal?: {
    keyOf?: (value: unknown) => string
    serialized?: () => readonly string[]
  }
}
type Props = Record<string, unknown>
type LookupPart = (
  instance: PrimitiveInstance,
  value?: unknown,
  extra?: object,
  parents?: Record<string, Props>
) => object
type Mixin = Remix.MixinDescriptor<HTMLElement, any, Remix.ElementProps>

/** A Remix handle updates on non-live state changes and cleans up on abort. Pass `{ id, signal }` or `{ signal }` to manage lifetime without auto-updating. @experimental */
type LifecycleScope = {
  signal: AbortSignal
  id?: string
  context?: Pick<Remix.Handle["context"], "get">
  update?: Remix.Handle["update"]
  queueTask?: Remix.Handle["queueTask"]
}

type CamelCase<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Head}${Capitalize<CamelCase<Tail>>}`
  : S

type Args<T, Input = T> = {} extends Input ? [props?: T] : [props: T]
type ByProps<Props, View, This = unknown> = (
  this: This,
  ...args: Args<Props>
) => View
type ShorthandProps<Props> = {
  [K in keyof Props as Exclude<K, "value">]: {} extends Pick<Props, K>
    ? Props[K] | undefined
    : Props[K]
}
type ValueOf<T> = Exclude<T[keyof T & "value"], undefined>
type MakePart<Props, View, Value = ValueOf<Props>, This = unknown> = ByProps<
  Props,
  View,
  This
> &
  ([Value] extends [never]
    ? {}
    : (
        this: This,
        value: Value & (string | number),
        ...args: Args<ShorthandProps<Props>, Omit<Props, "value">>
      ) => View)

/** A mixable part view holding live state snapshot, presence, child lookups, and explicit subscription. @experimental */
interface SlotView<State> extends Remix.Mixable<HTMLElement> {
  /** Returns the Remix mixin descriptor for this part. */
  [Remix.toMixin](): Mixin
  /** Whether the part should be rendered in the DOM. */
  readonly present: boolean
  /** Current render-state snapshot for this part. */
  readonly state: Readonly<State>
  /** Subscribe a handle in setup to update when this part or the named fields change. Returns an unsubscribe function. */
  subscribe(
    handle: UpdateHandle,
    ...fields: (Extract<keyof State, string> | "present")[]
  ): () => void
}

type GenericOf<P> = P extends { generic?: infer G extends PrimitiveGeneric }
  ? G
  : never
type Applied<G, T, U> = G & { T: T; U: U }
type DefaultOf<G extends PrimitiveGeneric, K extends "T" | "U"> = G extends {
  defaults: Record<K, infer D>
}
  ? D & G[K]
  : G[K]

type StateIn<P extends Primitive, S extends SlotName<P>, A> = A extends {
  state: Record<S, infer GState>
}
  ? GState
  : StateOf<P, S>

type OwnPartProps<P, S extends PropertyKey, Props> = P extends {
  partProps: infer OwnMap
}
  ? S extends keyof OwnMap
    ? Omit<Props, keyof OwnMap[S]> & OwnMap[S]
    : Props
  : Props

type PartProps<
  P extends Primitive,
  S extends SlotName<P>,
  Controller,
  Parent = "",
  Props = Bound<PropsOf<P, S>, Controller, S>,
> = P extends { childProps: infer Map }
  ? S extends keyof Map & Children<P, Parent>[keyof Children<P, Parent>]
    ? Omit<Props, keyof Map[S]> & Map[S]
    : OwnPartProps<P, S, Props>
  : OwnPartProps<P, S, Props>

// Filtering can remove or reorder a group's children, even when the source is a tuple.
type VisibleRow<T> = T extends { type: "group"; items: (infer Child)[] }
  ? Omit<T, "items"> & { items: Child[] }
  : T
type WithItems<State, Item> = [Item] extends [never]
  ? State
  : State extends { items: unknown[] }
    ? Omit<State, "items"> & { items: VisibleRow<Item>[] }
    : State

type Popup = PopupController<any, any, any, any, any>
type BoundApi<Api, C> = [C] extends [never]
  ? Api
  : {
      [K in keyof Api]: K extends keyof C &
        (keyof Popup | "getValue" | "setValue" | "getHighlighted" | "highlight")
        ? C[K]
        : Api[K]
    }

type WithValue<T, V> = { [K in keyof T]: K extends "value" ? V : T[K] }
type Bound<T, C, Slot = ""> = [C] extends [never]
  ? T
  : C extends { item: infer Value; getValue: () => infer Selected }
    ? Slot extends "item" | "chip" | "chip-remove"
      ? WithValue<T, Value>
      : Slot extends "" | "value"
        ? WithValue<T, Selected>
        : T
    : C extends PopupController<infer Payload, any, any, infer Result, any>
      ? {
          [K in keyof T]: K extends "payload"
            ? Payload | undefined
            : K extends "value"
              ? Slot extends "close"
                ? T[K] & Result
                : T[K]
              : T[K]
        }
      : T

type Children<P, S> = P extends { children: infer Map }
  ? [S] extends [keyof Map]
    ? Map[Extract<keyof Map, S>]
    : {}
  : {}

type OverrideState<P, K extends PropertyKey, Base> = P extends {
  states: infer Map
}
  ? K extends keyof Map
    ? Omit<Base, keyof Map[K]> & Map[K]
    : Base
  : Base

type ViewState<
  P extends Primitive,
  S extends SlotName<P>,
  A = never,
> = OverrideState<P, S, [A] extends [never] ? StateOf<P, S> : StateIn<P, S, A>>

type View<
  P extends Primitive,
  S extends SlotName<P>,
  Item,
  Controller,
  A = never,
> = SlotView<WithItems<Bound<ViewState<P, S, A>, Controller, S>, Item>> & {
  part<C extends SlotName<P>>(
    slot: C,
    ...args: Args<PartProps<P, C, Controller, S>>
  ): View<P, C, Item, Controller, A>
} & {
  [K in keyof Children<P, S>]: Children<P, S>[K] extends infer C extends
    SlotName<P>
    ? MakePart<
        PartProps<P, C, Controller, S>,
        View<P, C, Item, Controller, A>,
        ValueOf<PartProps<P, C, Controller, S>>,
        SlotView<unknown>
      >
    : never
}

type BehaviorOptions<P extends Primitive, Options> = [Options] extends [never]
  ? OptionsOf<P>
  : Options

type BehaviorMembers<
  P extends Primitive,
  Item,
  Controller,
  A = never,
  Options = never,
> = {
  part<S extends SlotName<P>>(
    slot: S,
    ...args: Args<PartProps<P, S, Controller, "">>
  ): View<P, S, Item, Controller, A>
  readonly instance: ReturnType<P>
  readonly api: BoundApi<TypesOf<P>["api"], Controller>
  readonly state: OverrideState<P, "", Bound<TypesOf<P>["state"], Controller>>
  /** Shallow-merge updated controlled or dynamic options into the current options. */
  setOptions(options: Partial<BehaviorOptions<P, Options>>): void
  /** Subscribe a handle in setup to update when this behavior changes. Returns an unsubscribe function. */
  subscribe(handle: UpdateHandle): () => void
}

type MixableRoot<P extends Primitive, Controller> =
  "root" extends SlotName<P>
    ? keyof Children<P, "root"> extends never
      ? {} extends PartProps<P, "root", Controller, "">
        ? Remix.Mixable<HTMLElement>
        : {}
      : {}
    : {}

type RadioFormInputValue = string | { value: string; disabled?: boolean }

type RadioFormInputProps = {
  /** Option values (or objects with `value` and optional `disabled`) rendered as hidden radio inputs. */
  values: readonly RadioFormInputValue[]
}

type ContextComponent<Props> = (
  handle: Remix.Handle<Props>
) => () => Remix.RemixNode

type ContextMember<P> = P extends {
  contextProps: infer Props extends object
}
  ? {
      /** Zero-DOM context provider for descendant primitives and controls. */
      readonly Context: ContextComponent<Props>
    }
  : {}

type FormInputMember<P> = P extends {
  formInputProps: infer Props extends object
}
  ? {
      /** Hidden form input elements for native form submission, reset, and validation. */
      readonly FormInput: ContextComponent<Props>
    }
  : P extends { hasFormInput: true }
    ? {
        /** Hidden form input elements for native form submission, reset, and validation. */
        readonly FormInput: ContextComponent<Record<string, never>>
      }
    : {}

type AnchorMember<P extends Primitive> = "anchor" extends
  | ("content" extends SlotName<P> ? keyof PropsOf<P, "content"> : never)
  | ("viewport" extends SlotName<P> ? keyof PropsOf<P, "viewport"> : never)
  ? {
      /** Mixin that marks an element as the positioning anchor for this popup. */
      anchor(): Mixin
    }
  : {}

/** State, actions, part lookups, and explicit subscriptions for one primitive instance. @experimental */
type PrimitiveBehavior<
  P extends Primitive,
  Item = never,
  Controller = never,
  A = never,
  Options = never,
> = BehaviorMembers<P, Item, Controller, A, Options> &
  MixableRoot<P, Controller> &
  ContextMember<P> &
  FormInputMember<P> &
  AnchorMember<P> & {
    [
      S in SlotName<P> as Exclude<
        CamelCase<S>,
        | keyof BehaviorMembers<P, Item, Controller, A, Options>
        | keyof ContextMember<P>
        | keyof FormInputMember<P>
        | keyof AnchorMember<P>
        | "then"
      >
    ]: MakePart<
      PartProps<P, S, Controller, "">,
      View<P, S, Item, Controller, A>
    >
  }

type PopupOptions<O, C, Details> = Omit<O, "controller" | "onPayloadChange"> & {
  controller?: C
  onPayloadChange?: (
    payload: C extends Popup ? ReturnType<C["getPayload"]> : unknown,
    details: Details
  ) => void
}

type Factory<P extends Primitive, Options> = (
  scope: LifecycleScope,
  ...args: Args<Options, OptionsOf<P>>
) => PrimitiveBehavior<P, never, never, never, Options>

type GenericFactory<P extends Primitive, G extends PrimitiveGeneric> = [
  G["U"],
] extends [never]
  ? <T extends G["T"] = DefaultOf<G, "T">>(
      scope: LifecycleScope,
      ...args: Args<Applied<G, T, never>["options"], OptionsOf<P>>
    ) => PrimitiveBehavior<
      P,
      never,
      never,
      Applied<G, T, never>,
      Applied<G, T, never>["options"]
    >
  : <
      T extends G["T"] = DefaultOf<G, "T">,
      U extends G["U"] = DefaultOf<G, "U">,
    >(
      scope: LifecycleScope,
      ...args: Args<Applied<G, T, U>["options"], OptionsOf<P>>
    ) => PrimitiveBehavior<
      P,
      never,
      never,
      Applied<G, T, U>,
      Applied<G, T, U>["options"]
    >

type PopupFactory<P extends Primitive, O = OptionsOf<P>> =
  Required<O> extends {
    controller: infer Controller extends Popup
    onPayloadChange: (payload: unknown, details: infer Details) => void
  }
    ? <C extends Controller | undefined = undefined>(
        scope: LifecycleScope,
        ...args: Args<PopupOptions<O, C, Details>, O>
      ) => PrimitiveBehavior<
        P,
        never,
        undefined extends C ? never : C,
        never,
        PopupOptions<O, C, Details>
      >
    : never

/** Create a primitive behavior in component setup. Call `behavior.setOptions(patch)` to merge updated options. @experimental */
type PrimitiveFactory<P extends Primitive> = ([PopupFactory<P>] extends [never]
  ? [GenericOf<P>] extends [never]
    ? {}
    : GenericFactory<P, GenericOf<P>>
  : PopupFactory<P>) &
  Factory<P, OptionsOf<P>>

/** Optional features to install when a part first uses them. @experimental */
type FactoryConfig = { features?: readonly Feature[] }

export type {
  FactoryConfig,
  Internal,
  LifecycleScope,
  LookupPart,
  Mixin,
  PrimitiveBehavior,
  PrimitiveFactory,
  RadioFormInputProps,
  RadioFormInputValue,
  SlotView,
  UpdateHandle,
}
