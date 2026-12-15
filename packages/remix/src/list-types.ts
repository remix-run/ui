import type * as Remix from "@remix-run/component"
import type { OptionsOf, Primitive } from "@ui-sdk/core"
import type { AutocompletePrimitive } from "@ui-sdk/core/autocomplete"
import type {
  ComboboxController,
  ComboboxOptions,
  ComboboxPrimitive,
  ComboboxSharedOptions,
} from "@ui-sdk/core/combobox"
import type { CommandPrimitive } from "@ui-sdk/core/command"
import type {
  ListboxController,
  ListboxOptions,
  ListboxPrimitive,
  ListboxSharedOptions,
} from "@ui-sdk/core/listbox"
import type {
  ListData,
  SelectController,
  SelectOptions,
  SelectPrimitive,
  SelectSharedOptions,
  SelectValue,
} from "@ui-sdk/core/select"
import type {
  TextEditorAdapter,
  TriggerDefinition,
  TriggerMenuPrimitive,
} from "@ui-sdk/core/trigger-menu"
import type { LifecycleScope, PrimitiveBehavior } from "./primitive-types"

type Rows<T> = T extends (...args: never[]) => infer Result
  ? Rows<Awaited<Result>>
  : T extends readonly (infer Item)[]
    ? Item
    : never
type Items<T> = T extends { items?: infer Data } ? Rows<Data> : never
type InGroup<T> = T extends { type: "group" } ? Items<T> : T
type ArgumentsOf<T> = T extends { arguments?: infer Args }
  ? Items<Rows<Args>>
  : never
type TriggerRows<T> = Items<T> | ArgumentsOf<Items<T> | Items<Items<T>>>

// A command page can show different rows at every depth. Keep core's type for nested pages.
type ListRows<P extends Primitive, Item> = P extends CommandPrimitive
  ? [Items<InGroup<Item>>] extends [never]
    ? Item
    : never
  : Item

type ListPartOverrides = {
  partProps: {
    "group-label": { group: string; id: string }
    "item-indicator": { item: string }
  }
  childProps: {
    "group-label": {}
    "item-indicator": {}
  }
}

type ListFactory<
  P extends Primitive & (AutocompletePrimitive | CommandPrimitive),
> = {
  <
    Data extends ListData<unknown> = never,
    Empty extends ListData<unknown> = never,
  >(
    scope: LifecycleScope,
    options?: OptionsOf<P> & { items?: Data; emptyItems?: Empty }
  ): PrimitiveBehavior<
    P & ListPartOverrides,
    ListRows<P, Rows<Data | Empty>>,
    never,
    never,
    OptionsOf<P> & { items?: Data; emptyItems?: Empty }
  >
}

type TriggerFactory<P extends Primitive & TriggerMenuPrimitive> = <
  Trigger extends TriggerDefinition<unknown>,
>(
  scope: LifecycleScope,
  options: OptionsOf<P> & { triggers: Trigger[] }
) => PrimitiveBehavior<
  P & ListPartOverrides,
  TriggerRows<Trigger>,
  never,
  never,
  OptionsOf<P> & { triggers: Trigger[] }
> & {
  /** Mixin that connects a custom text editor adapter to this trigger menu and joins any surrounding field context. */
  editor<El extends HTMLElement = HTMLElement>(
    createAdapter: (node: El) => TextEditorAdapter
  ): Remix.MixinDescriptor<El, any, Remix.ElementProps>
}

type SelectionPrimitive = Primitive &
  (SelectPrimitive | ComboboxPrimitive | ListboxPrimitive)
type SelectionOptions<P, T> = P extends SelectPrimitive
  ? SelectSharedOptions<T>
  : P extends ComboboxPrimitive
    ? ComboboxSharedOptions<T>
    : ListboxSharedOptions<T>
type SelectionController<P, T, M extends boolean> = P extends SelectPrimitive
  ? SelectController<T, M>
  : P extends ComboboxPrimitive
    ? ComboboxController<T, M>
    : ListboxController<T, M>
type SelectionItem<T> = unknown extends T
  ? T
  : [T] extends [null | never[]]
    ? string
    : T
type SelectionInput<
  P extends SelectionPrimitive,
  T,
  M extends boolean,
> = SelectionOptions<P, T | SelectionItem<T>> &
  ([M] extends [true] ? { multiple: true } : {}) & {
    value?: SelectValue<T, M>
    defaultValue?: SelectValue<T, M>
    onValueChange?: (
      value: SelectValue<SelectionItem<T>, M>,
      details: Parameters<
        NonNullable<OptionsOf<P>["onValueChange" & keyof OptionsOf<P>]>
      >[1]
    ) => void
    multiple?: M
    controller?: SelectionController<P, T, M>
  }
type Selection<
  P extends SelectionPrimitive,
  T,
  M extends boolean,
  Item = never,
  Options = SelectionInput<P, T, M>,
> = PrimitiveBehavior<
  P & ListPartOverrides,
  [Item] extends [never] ? ListData<SelectionItem<T>>[number] : Item,
  SelectionController<P, SelectionItem<T>, M> & { item: SelectionItem<T> },
  never,
  Options
>

type SelectionDefaults<P> = P extends SelectPrimitive
  ? SelectOptions
  : P extends ComboboxPrimitive
    ? ComboboxOptions
    : ListboxOptions

type SelectionFactory<P extends SelectionPrimitive> = {
  <T = string, M extends boolean = false, Data = unknown, Empty = unknown>(
    scope: LifecycleScope,
    options: SelectionInput<P, T, M> & {
      items?: Data
    } & (P extends ListboxPrimitive ? {} : { emptyItems?: Empty })
  ): Selection<
    P,
    T,
    M,
    Rows<Data> | Rows<Empty>,
    SelectionInput<P, T, M> & {
      items?: Data
    } & (P extends ListboxPrimitive ? {} : { emptyItems?: Empty })
  >
  <T>(
    scope: LifecycleScope,
    options: SelectionInput<P, T, true>
  ): Selection<P, T, true>
  (
    scope: LifecycleScope
  ): PrimitiveBehavior<
    P & ListPartOverrides,
    never,
    never,
    never,
    SelectionDefaults<P>
  >
  <T>(scope: LifecycleScope): Selection<P, T, false>
}

export type { ListFactory, SelectionFactory, TriggerFactory }
