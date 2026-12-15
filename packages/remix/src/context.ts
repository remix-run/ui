import {
  createElement,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import type { FieldApi } from "@ui-sdk/core/field"
import type { TokenInputApi } from "@ui-sdk/core/token-input"
import type { ToolbarApi } from "@ui-sdk/core/toolbar"
import { optionOf, setOptions, type Instance, type Props } from "./bindings"
import type { LifecycleScope } from "./primitive-types"

type ContextReader = NonNullable<LifecycleScope["context"]>

type PopupScopeValue = {
  instance: Instance
  props?: { id?: string; value?: string }
  outer?: PopupScopeValue
}

type ToolbarScopeValue = {
  instance: Instance
  disabled: () => boolean
  subscribe: (listener: () => void, signal: AbortSignal) => void
}

type PopupContextProps = {
  /** Keyed content ID when the parent popup renders keyed content parts. */
  id?: string
  /** Keyed content value when the parent popup renders keyed content parts. */
  value?: string
  children?: RemixNode
}

type ToolbarContextProps = {
  /** Disable nested toggles, toggle groups, and segmented controls inside this scope. */
  disabled?: boolean
  children?: RemixNode
}

type NavigationMenuContextProps = {
  /** The parent item value whose content holds a nested navigation menu. */
  item: string
  children?: RemixNode
}

type NavigationMenuScopeValue = {
  instance: Instance
  item: string
}

type ChildrenProps = {
  children?: RemixNode
}

function defineScope() {
  return function InstanceScope(
    handle: Handle<ChildrenProps & { instance: Instance }, Instance>
  ) {
    handle.context.set(handle.props.instance)
    return () => {
      handle.context.set(handle.props.instance)
      return handle.props.children
    }
  }
}

function bindScope(Scope: ReturnType<typeof defineScope>) {
  return (instance: Instance) =>
    function BoundContext(handle: Handle<ChildrenProps>) {
      return () => createElement(Scope, { instance }, handle.props.children)
    }
}

function PopupScope(
  handle: Handle<PopupContextProps & { instance: Instance }, PopupScopeValue>
) {
  const outer = handle.context.get(PopupScope)
  const current: PopupScopeValue = {
    instance: handle.props.instance,
    outer,
  }
  handle.context.set(current)
  return () => {
    const { instance, id, value, children } = handle.props
    current.instance = instance
    current.props =
      id !== undefined || value !== undefined ? { id, value } : undefined
    return children
  }
}

function popupTarget(scope: PopupScopeValue | undefined, own: Instance) {
  let at = scope
  while (at && at.instance === own) {
    at = at.outer
  }
  return at
}

const FieldScope = defineScope()
const CheckboxGroupScope = defineScope()
const ToggleGroupScope = defineScope()
const MenubarScope = defineScope()
const MenuScope = defineScope()
const EditorScope = defineScope()

function NavigationMenuScope(
  handle: Handle<
    NavigationMenuContextProps & { instance: Instance },
    NavigationMenuScopeValue
  >
) {
  const current: NavigationMenuScopeValue = {
    instance: handle.props.instance,
    item: handle.props.item,
  }
  handle.context.set(current)
  return () => {
    current.instance = handle.props.instance
    current.item = handle.props.item
    return handle.props.children
  }
}

function FieldGroupScope(handle: Handle<ChildrenProps, Instance | undefined>) {
  handle.context.set(handle.context.get(FieldScope))
  return () => {
    handle.context.set(handle.context.get(FieldScope))
    return handle.props.children
  }
}

function ToolbarScope(
  handle: Handle<
    ToolbarContextProps & { instance?: Instance },
    ToolbarScopeValue | undefined
  >
) {
  let instance = handle.props.instance
  if (!instance) {
    handle.context.set(undefined)
    return () => handle.props.children
  }
  const outer = handle.context.get(ToolbarScope)
  let ownDisabled = Boolean(handle.props.disabled)
  const listeners = new Set<() => void>()
  const notify = () => {
    for (const listener of listeners) {
      listener()
    }
  }
  outer?.subscribe(notify, handle.signal)
  handle.context.set({
    get instance() {
      return instance!
    },
    disabled: () => ownDisabled || Boolean(outer?.disabled()),
    subscribe(listener, signal) {
      if (signal.aborted) {
        return
      }
      listeners.add(listener)
      signal.addEventListener("abort", () => listeners.delete(listener), {
        once: true,
      })
    },
  })
  return () => {
    instance = handle.props.instance
    const nextDisabled = Boolean(handle.props.disabled)
    if (nextDisabled !== ownDisabled) {
      ownDisabled = nextDisabled
      notify()
    }
    return handle.props.children
  }
}

function createPopupContext(instance: Instance) {
  return function PopupContext(handle: Handle<PopupContextProps>) {
    return () =>
      createElement(
        ToolbarScope,
        undefined,
        createElement(
          PopupScope,
          {
            instance,
            id: handle.props.id,
            value: handle.props.value,
          },
          handle.props.children
        )
      )
  }
}

const createFieldContext = bindScope(FieldScope)
const createToggleGroupContext = bindScope(ToggleGroupScope)
const createMenubarContext = bindScope(MenubarScope)
const createTokenInputContext = bindScope(EditorScope)

function createToolbarContext(instance: Instance) {
  return function ToolbarContext(handle: Handle<ToolbarContextProps>) {
    return () =>
      createElement(
        ToolbarScope,
        {
          instance,
          disabled: handle.props.disabled,
        },
        handle.props.children
      )
  }
}

function createCheckboxGroupContext(instance: Instance) {
  return function CheckboxGroupContext(handle: Handle<ChildrenProps>) {
    return () =>
      createElement(
        FieldGroupScope,
        undefined,
        createElement(CheckboxGroupScope, { instance }, handle.props.children)
      )
  }
}

function createRadioGroupContext() {
  return function RadioGroupContext(handle: Handle<ChildrenProps>) {
    return () =>
      createElement(FieldGroupScope, undefined, handle.props.children)
  }
}

function createMenuContext(instance: Instance) {
  return function MenuContext(handle: Handle<PopupContextProps>) {
    return () =>
      createElement(
        ToolbarScope,
        undefined,
        createElement(
          PopupScope,
          {
            instance,
            id: handle.props.id,
            value: handle.props.value,
          },
          createElement(MenuScope, { instance }, handle.props.children)
        )
      )
  }
}

function createNavigationMenuContext(instance: Instance) {
  return function NavigationMenuContext(
    handle: Handle<NavigationMenuContextProps>
  ) {
    return () =>
      createElement(
        NavigationMenuScope,
        { instance, item: handle.props.item },
        handle.props.children
      )
  }
}

function resolveField(context: ContextReader | undefined, own?: boolean) {
  const field = context?.get(FieldScope)
  if (!field) {
    return undefined
  }
  return own && field === context?.get(FieldGroupScope) ? undefined : field
}

function withFieldOptions(
  scope: LifecycleScope,
  options: Props,
  own?: boolean
) {
  const field = resolveField(scope.context, own)
  if (!field) {
    return { options }
  }
  const name = optionOf(field, "name")
  const explicitDisabled = options.disabled !== undefined
  const fieldDisabled = (field.api as FieldApi).disabled()
  const next: Props = { ...options }
  if (next.name === undefined && name !== undefined) {
    next.name = name
  }
  if (!explicitDisabled && fieldDisabled) {
    next.disabled = true
  }
  const onSetup = explicitDisabled
    ? undefined
    : (instance: Instance) => {
        let last = fieldDisabled
        const stop = field.subscribe(() => {
          const disabled = (field.api as FieldApi).disabled()
          if (disabled !== last) {
            last = disabled
            setOptions(instance, { disabled: disabled || undefined })
          }
        })
        scope.signal.addEventListener("abort", stop, { once: true })
      }
  return { options: next, onSetup }
}

function withToolbarScope(scope: LifecycleScope, options: Props) {
  if (options.toolbar !== undefined) {
    return { options }
  }
  const toolbar = scope.context?.get(ToolbarScope)
  if (!toolbar) {
    return { options }
  }
  const read = () =>
    (toolbar.instance.api as ToolbarApi).internal.scopeIn(toolbar.disabled())
  return {
    options: { ...options, toolbar: read },
    onSetup: (instance: Instance) => {
      toolbar.subscribe(() => {
        setOptions(instance, {
          toolbar: () =>
            (toolbar.instance.api as ToolbarApi).internal.scopeIn(
              toolbar.disabled()
            ),
        })
      }, scope.signal)
    },
  }
}

function withEditorContext(scope: LifecycleScope, options: Props) {
  if (options.editor !== undefined) {
    return options
  }
  const input = scope.context?.get(EditorScope)
  if (!input) {
    return options
  }
  return { ...options, editor: (input.api as TokenInputApi).editor }
}

function withMenuContext(scope: LifecycleScope, options: Props) {
  if (options.parent === undefined) {
    const parent = scope.context?.get(MenuScope)
    if (parent) {
      return { ...options, parent: parent.api }
    }
  }
  if (options.parent === undefined && options.menubar === undefined) {
    const bar = scope.context?.get(MenubarScope)
    if (bar) {
      return { ...options, menubar: () => bar.api }
    }
  }
  return options
}

function withCheckboxGroup(scope: LifecycleScope, options: Props) {
  if (options.group !== undefined) {
    return options
  }
  const group = scope.context?.get(CheckboxGroupScope)
  return group ? { ...options, group: () => group.api } : options
}

function withToggleGroup(scope: LifecycleScope, options: Props) {
  if (options.group !== undefined) {
    return options
  }
  const group = scope.context?.get(ToggleGroupScope)
  return group ? { ...options, group: () => group.api } : options
}

function withNavigationMenuContext(scope: LifecycleScope, options: Props) {
  if (options.parent !== undefined) {
    return options
  }
  const parent = scope.context?.get(NavigationMenuScope)
  return parent
    ? { ...options, parent: { api: parent.instance.api, item: parent.item } }
    : options
}

export {
  PopupScope,
  ToolbarScope,
  createCheckboxGroupContext,
  createFieldContext,
  createMenuContext,
  createMenubarContext,
  createNavigationMenuContext,
  createPopupContext,
  createRadioGroupContext,
  createToggleGroupContext,
  createTokenInputContext,
  createToolbarContext,
  popupTarget,
  resolveField,
  withCheckboxGroup,
  withEditorContext,
  withFieldOptions,
  withMenuContext,
  withNavigationMenuContext,
  withToggleGroup,
  withToolbarScope,
}
export type {
  ChildrenProps,
  NavigationMenuContextProps,
  PopupContextProps,
  PopupScopeValue,
  ToolbarContextProps,
}
