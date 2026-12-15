import type * as Core from "@ui-sdk/core"
import * as core from "@ui-sdk/core/renderer"
import {
  createElement,
  createMixin,
  type ElementProps,
} from "@remix-run/component"
import {
  triggerMenu as triggerMenuPrimitive,
  type TextEditorAdapter,
} from "@ui-sdk/core/trigger-menu"
import {
  isBrowser,
  optionOf,
  setOptions,
  type Instance,
  type Props,
} from "./bindings"
import {
  createPopupContext,
  resolveField,
  withEditorContext,
  withFieldOptions,
  type PopupContextProps,
} from "./context"
import { empty } from "./host"
import { bindPrimitive } from "./use-primitive"
import type { TriggerFactory } from "./list-types"
import type { LifecycleScope } from "./primitive-types"
import { item, itemChild } from "./list-parts"

const editorHost = { by: "framework", attaches: "all" } as const
const nativeFormTags = new Set(["input", "textarea", "select"])

type EditorAdapterFactory = (node: HTMLElement) => TextEditorAdapter

const editorMixin = createMixin<
  HTMLElement,
  [Instance, EditorAdapterFactory],
  ElementProps
>((handle) => {
  let currentInstance: Instance | undefined
  let currentFactory: EditorAdapterFactory | undefined
  let node: HTMLElement | undefined
  let adapter: TextEditorAdapter | undefined
  let fieldPart: Core.Part | undefined
  let activeFieldPart: Core.Part | undefined
  let activeFieldProps: Props = empty
  let unbindField: (() => void) | undefined
  let stopField: (() => void) | undefined
  const fieldInstance = resolveField(handle.context)

  function detachEditor() {
    if (
      currentInstance &&
      adapter &&
      optionOf(currentInstance, "editor") === adapter
    ) {
      setOptions(currentInstance, { editor: undefined })
    }
    adapter = undefined
  }
  function attachEditor(element: HTMLElement) {
    if (!currentInstance || !currentFactory) {
      return
    }
    adapter = currentFactory(element)
    setOptions(currentInstance, { editor: adapter })
  }
  function unbindFieldSlot() {
    stopField?.()
    stopField = undefined
    unbindField?.()
    unbindField = undefined
    fieldPart = undefined
  }
  function syncField(element: HTMLElement) {
    if (activeFieldPart === fieldPart) {
      return
    }
    unbindFieldSlot()
    if (!activeFieldPart) {
      return
    }
    fieldPart = activeFieldPart
    unbindField = core.bind(fieldPart, element, editorHost)
    stopField = core.subscribe(
      fieldPart,
      () => {
        void handle.update()
      },
      activeFieldProps
    )
  }
  if (isBrowser) {
    handle.addEventListener("insert", (event) => {
      detachEditor()
      unbindFieldSlot()
      node = event.node
      attachEditor(node)
      syncField(node)
    })
    handle.addEventListener("remove", () => {
      unbindFieldSlot()
      detachEditor()
      node = undefined
    })
  }
  return (
    instance: Instance,
    createAdapter: EditorAdapterFactory,
    author: ElementProps
  ) => {
    const swapped = currentInstance !== instance
    currentFactory = createAdapter
    if (swapped) {
      detachEditor()
      currentInstance = instance
      if (node) {
        attachEditor(node)
      }
    }
    const joinField =
      fieldInstance && author["data-slot"] !== "field-control"
        ? fieldInstance
        : undefined
    if (!joinField) {
      activeFieldPart = undefined
      activeFieldProps = empty
      if (node) {
        syncField(node)
      }
      return createElement(handle.element)
    }
    const authorId = typeof author.id === "string" ? author.id : undefined
    activeFieldProps = {
      id: authorId,
      describedBy:
        typeof author["aria-describedby"] === "string"
          ? author["aria-describedby"]
          : undefined,
      label:
        typeof author["aria-label"] === "string"
          ? author["aria-label"]
          : undefined,
    }
    activeFieldPart = joinField.part("control", activeFieldProps)
    const rendered = core.attrs(activeFieldPart, activeFieldProps)
    if (node) {
      syncField(node)
    }
    const raw = core.yieldToAuthor(rendered, (name) => {
      for (const key in author) {
        if (key.toLowerCase() === name && author[key] !== undefined) {
          return true
        }
      }
      return false
    })
    let patched: ElementProps | undefined
    const edit = () => (patched ??= { ...raw })
    for (const key in raw) {
      const value = raw[key]
      if (value === undefined || (key === "id" && author.id)) {
        delete edit()[key]
      } else if (key === "class" && author.class) {
        edit().class = `${author.class} ${value}`
      }
    }
    if (
      rendered.name === undefined &&
      author.name === undefined &&
      nativeFormTags.has(handle.element.__rmxMixinElementType)
    ) {
      const name = optionOf(joinField, "name")
      if (typeof name === "string") {
        edit().name = name
      }
    }
    return createElement(handle.element, patched ?? raw)
  }
})

const triggerMenuChildren = {
  group: { label: "group-label", item: "item" },
  item: { icon: "item-icon" },
} as const

const createTriggerMenuBase = /* @__PURE__ */ bindPrimitive(
  triggerMenuPrimitive,
  {
    parts: {
      input: { fieldControl: true },
      content: { popup: true },
      item,
      "item-icon": itemChild,
    },
    children: triggerMenuChildren,
    context: createPopupContext,
    setup: (scope, options) =>
      withFieldOptions(scope, withEditorContext(scope, options)),
  }
)

/**
 * Opens suggestions at the caret when you type a trigger such as @, /, or #.
 * @experimental
 */
const createTriggerMenu = ((scope: LifecycleScope, options: Props) => {
  const behavior = createTriggerMenuBase(scope, options as never)
  return Object.assign(behavior, {
    editor: (createAdapter: EditorAdapterFactory) =>
      editorMixin(behavior.instance, createAdapter),
  })
}) as unknown as TriggerFactory<
  typeof triggerMenuPrimitive & {
    children: typeof triggerMenuChildren
    contextProps: PopupContextProps
  }
>

export { createTriggerMenu }
export {
  createTriggerMenuController,
  textFieldAdapter,
} from "@ui-sdk/core/trigger-menu"
export type {
  EditorChange,
  EditorReplaceOptions,
  ListFilter,
  ListHighlightDetails,
  ListItem,
  ListSeparator,
  TextEditorAdapter,
  TextRange,
  TextRect,
  Token,
  TokenInsert,
  TriggerAfter,
  TriggerArgument,
  TriggerBoundary,
  TriggerDefinition,
  TriggerItemsLoader,
  TriggerMatch,
  TriggerMenuApi,
  TriggerMenuChangeOptions,
  TriggerMenuContentProps,
  TriggerMenuContentState,
  TriggerMenuController,
  TriggerMenuData,
  TriggerMenuDataGroup,
  TriggerMenuDataItem,
  TriggerMenuDismissReason,
  TriggerMenuEmptyState,
  TriggerMenuHintState,
  TriggerMenuInputState,
  TriggerMenuItemIconProps,
  TriggerMenuItemIconState,
  TriggerMenuItemProps,
  TriggerMenuItemState,
  TriggerMenuOpenChangeReason,
  TriggerMenuOptions,
  TriggerMenuPrimitive,
  TriggerMenuQueryChangeReason,
  TriggerMenuSelectDetails,
  TriggerMenuStatusState,
  TriggerRule,
} from "@ui-sdk/core/trigger-menu"
