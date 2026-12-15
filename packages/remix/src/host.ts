import type * as Core from "@ui-sdk/core"
import * as core from "@ui-sdk/core/renderer"
import {
  createElement,
  type ElementProps,
  type MixinHandle,
} from "@remix-run/component"
import {
  dispatch,
  getAnchor,
  isBrowser,
  mount,
  nextPartId,
  optionOf,
  sameProps,
  subscribeAnchor,
  unmount,
  type Instance,
  type Props,
  type Slot,
} from "./bindings"
import { PopupScope, ToolbarScope, popupTarget, resolveField } from "./context"

const empty: Props = Object.freeze({})
const host = { by: "framework", attaches: "all" } as const
const hiddenRule =
  '@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }'
const booleanAutocorrect =
  isBrowser && typeof document.createElement("input").autocorrect === "boolean"
const valueRoles = new Set(["combobox", "meter", "progressbar", "option"])
const nativeFormTags = new Set(["input", "textarea", "select"])

function declarations(css: string) {
  const entries: string[] = []
  let start = 0
  let quote = ""
  let depth = 0
  let comment = false
  for (let i = 0; i < css.length; i++) {
    const char = css[i]
    if (comment) {
      if (char === "*" && css[i + 1] === "/") {
        comment = false
        i++
      }
      continue
    }
    if (quote) {
      if (char === "\\") {
        i++
      } else if (char === quote) {
        quote = ""
      }
      continue
    }
    if (char === "/" && css[i + 1] === "*") {
      comment = true
      i++
      continue
    }
    if (char === '"' || char === "'") {
      quote = char
    } else if ("([{".includes(char)) {
      depth++
    } else if (")]}".includes(char) && depth > 0) {
      depth--
    } else if (char === ";" && depth === 0) {
      entries.push(css.slice(start, i))
      start = i + 1
    }
  }
  entries.push(css.slice(start))
  return entries
}

function mergeStyle(css: string, author: unknown) {
  if (typeof author === "string" || (!isBrowser && !author)) {
    return author ? `${css};${author}` : css
  }
  const style: Record<string, unknown> = {}
  for (const rawEntry of declarations(css)) {
    const entry = rawEntry.includes("/*")
      ? rawEntry.replace(/\/\*[\s\S]*?\*\//g, "")
      : rawEntry
    const index = entry.indexOf(":")
    const name = entry.slice(0, index).trim()
    if (index > 0 && name) {
      const key = name.startsWith("--")
        ? name
        : name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())
      style[key] = entry.slice(index + 1).trim()
    }
  }
  if (author && typeof author === "object") {
    for (const [key, value] of Object.entries(author)) {
      if (value !== undefined) {
        style[key] = value
      }
    }
  }
  return style
}

type Host = MixinHandle<HTMLElement, ElementProps>
type FieldControlMode =
  true | "own" | ((props: Props, instance: Instance) => boolean)
type ToolbarItemMode = "button" | "input"
type PassthroughMode = boolean | ((props: Props) => boolean)

function withAnchor(instance: Instance, props: Props) {
  if (props.anchor !== undefined) {
    return props
  }
  const anchor = getAnchor(instance)
  return anchor ? { ...props, anchor } : props
}

function passthroughStyle(author: unknown) {
  if (typeof author === "string") {
    return author ? `${author};display:contents` : "display:contents"
  }
  if (!isBrowser && !author) {
    return "display:contents"
  }
  const style: Record<string, unknown> = {}
  if (author && typeof author === "object") {
    for (const [key, value] of Object.entries(author)) {
      if (value !== undefined) {
        style[key] = value
      }
    }
  }
  style.display = "contents"
  return style
}

function createHost(
  handle: Host,
  slot: string,
  hasBind: boolean,
  idNames: readonly string[],
  afterBind?: (element: HTMLElement, instance: Instance) => (() => void) | void,
  popup = false,
  fieldControl?: FieldControlMode,
  toolbarItem?: ToolbarItemMode,
  usesAnchor = false,
  passthrough?: PassthroughMode
) {
  let current: Slot | undefined
  let props = empty
  let node: HTMLElement | undefined
  let disconnect: (() => void) | undefined
  let unbind: (() => void) | undefined
  let unbindHandlers: (() => void) | undefined
  let unbindExtra: (() => void) | undefined
  let stop: (() => void) | undefined
  let stopAnchor: (() => void) | undefined
  let fieldPart: Core.Part | undefined
  let activeFieldPart: Core.Part | undefined
  let activeFieldProps: Props = empty
  let unbindField: (() => void) | undefined
  let stopField: (() => void) | undefined
  let toolbarPart: Core.Part | undefined
  let activeToolbarPart: Core.Part | undefined
  let activeToolbarProps: Props = empty
  let toolbarItemId: string | undefined
  let unbindToolbar: (() => void) | undefined
  let stopToolbar: (() => void) | undefined
  let version: number
  let initialValue: string | undefined
  let stableIds: Record<string, string> | undefined
  let hadStyle = false
  let bound = false
  let shown = true
  let bindId = 0
  let rendered: Core.Attrs
  const popupScope = popup ? handle.context.get(PopupScope) : undefined
  const fieldInstance = fieldControl
    ? resolveField(handle.context, fieldControl === "own")
    : undefined
  const toolbarScope = toolbarItem
    ? handle.context.get(ToolbarScope)
    : undefined
  if (isBrowser && toolbarScope) {
    toolbarScope.subscribe(() => {
      void handle.update()
    }, handle.signal)
  }

  function isPassthrough(next: Props) {
    return typeof passthrough === "function"
      ? passthrough(next)
      : Boolean(passthrough)
  }
  function hide(element: HTMLElement) {
    if (!isPassthrough(props)) {
      core.writeStyle(element.ownerDocument, "ui-sdk-hidden", hiddenRule)
    }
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
    unbindField = core.bind(fieldPart, element, host)
    stopField = core.subscribe(
      fieldPart,
      () => {
        void handle.update()
      },
      activeFieldProps
    )
  }
  function unbindToolbarSlot() {
    stopToolbar?.()
    stopToolbar = undefined
    unbindToolbar?.()
    unbindToolbar = undefined
    toolbarPart = undefined
  }
  function syncToolbar(element: HTMLElement) {
    let next = activeToolbarPart
    if (next && toolbarScope) {
      const root = toolbarScope.instance.part("root", empty, true).el
      const content = element.closest('[data-slot$="-content"]')
      if (content && root?.contains(content)) {
        next = undefined
      }
    }
    if (next === toolbarPart) {
      return
    }
    unbindToolbarSlot()
    if (!next) {
      return
    }
    toolbarPart = next
    unbindToolbar = core.bind(toolbarPart, element, host)
    stopToolbar = core.subscribe(
      toolbarPart,
      () => {
        void handle.update()
      },
      activeToolbarProps
    )
  }
  function bindSlot(element: HTMLElement, mounted: Slot, committed = false) {
    if (bound) {
      return
    }
    bound = true
    const id = ++bindId
    unbind = core.bind(mounted.part, element, host)
    const entries = Object.entries(core.handlers(mounted.part)) as [
      string,
      EventListener | undefined,
    ][]
    if (entries.length) {
      const cleanups: (() => void)[] = []
      const deferred: [string, EventListener][] = []
      const add = (el: HTMLElement, type: string, listener: EventListener) => {
        el.addEventListener(type, listener)
        cleanups.push(() => el.removeEventListener(type, listener))
      }
      for (const [type, listener] of entries) {
        if (!listener) {
          continue
        }
        // Controlled inputs revert in post-commit tasks, so input/change must run first.
        if (committed || type === "input" || type === "change") {
          add(element, type, listener)
        } else {
          deferred.push([type, listener])
        }
      }
      if (deferred.length) {
        // Attach after commit-phase `insert` so user `on()` handlers run first.
        handle.queueTask((el, signal) => {
          if (signal.aborted || bindId !== id || node !== el) {
            return
          }
          for (const [type, listener] of deferred) {
            add(el, type, listener)
          }
        })
      }
      unbindHandlers = () => {
        for (const cleanup of cleanups) {
          cleanup()
        }
      }
    }
    unbindExtra = afterBind?.(element, mounted.instance) || undefined
  }
  function scheduleBind(mounted: Slot) {
    if (bound) {
      return
    }
    const id = ++bindId
    // Wait until Remix removes `hidden` and patches attributes before binding.
    handle.queueTask((el, signal) => {
      if (
        signal.aborted ||
        bindId !== id ||
        node !== el ||
        current !== mounted ||
        !core.present(mounted.part, props)
      ) {
        return
      }
      bindSlot(el, mounted, true)
    })
  }
  function unbindSlot() {
    bindId++
    if (!bound) {
      return
    }
    bound = false
    unbindExtra?.()
    unbindExtra = undefined
    unbindHandlers?.()
    unbindHandlers = undefined
    unbind?.()
    unbind = undefined
  }
  function refresh() {
    if (!node || !current || version === core.renderVersion(current.instance)) {
      return
    }
    const { part } = current
    const nextShown = core.present(part, props)
    if (nextShown !== shown) {
      shown = nextShown
      if (!nextShown) {
        unbindSlot()
        hide(node)
      }
      void handle.update()
      return
    }
    if (
      nextShown &&
      !sameProps(rendered, core.attrs(part, props), core.directNames(part))
    ) {
      void handle.update()
    }
  }
  function listen(mounted: Slot) {
    stop?.()
    function change(live: boolean) {
      const update = dispatch(mounted, "change")
      if (live) {
        return
      }
      if (update) {
        void update.then(refresh)
      } else if (core.present(mounted.part, props)) {
        refresh()
      } else {
        queueMicrotask(refresh)
      }
    }
    stop = core.subscribe(mounted.part, change, props)
  }
  function attach(element: HTMLElement, mounted: Slot, deferred = false) {
    if (popupScope) {
      core.renderedAt(element, () => {
        const target = popupTarget(popupScope, mounted.instance)
        return target?.instance.part("content", target.props, true).el
      })
    }
    disconnect = core.connect(mounted.part, element)
    if (core.present(mounted.part, props)) {
      if (deferred) {
        scheduleBind(mounted)
      } else {
        bindSlot(element, mounted)
      }
    } else {
      hide(element)
    }
    syncField(element)
    syncToolbar(element)
    listen(mounted)
    if (usesAnchor) {
      stopAnchor?.()
      stopAnchor = subscribeAnchor(
        mounted.instance,
        () => {
          if (current === mounted && props.anchor === undefined) {
            mounted.instance.part(slot, withAnchor(mounted.instance, props))
          }
        },
        handle.signal
      )
    }
    mount(mounted.instance, mounted.part)
    if (!deferred) {
      refresh()
    }
  }
  function detach() {
    if (!node || !current) {
      return
    }
    stop?.()
    stop = undefined
    stopAnchor?.()
    stopAnchor = undefined
    unbindToolbarSlot()
    unbindFieldSlot()
    unbindSlot()
    disconnect?.()
    disconnect = undefined
    unmount(current.instance, current.part)
  }
  if (isBrowser) {
    handle.addEventListener("insert", (event) => {
      detach()
      node = event.node
      if (current) {
        attach(node, current)
      }
    })
    handle.addEventListener("remove", () => {
      detach()
      node = undefined
    })
  }

  return (instance: Instance, next: Props, author: ElementProps) => {
    if (current && instance !== current.instance) {
      stableIds = undefined
    }
    for (const name of idNames) {
      if (next[name] === undefined) {
        stableIds ??= {}
        next[name] = stableIds[name] ??= nextPartId(instance)
      }
    }
    const last = props
    props = next
    const effective = usesAnchor ? withAnchor(instance, props) : props
    const part = instance.part(slot, effective)
    let swapped = false
    if (!current || part !== current.part) {
      swapped = true
      detach()
      initialValue = undefined
      current = { instance, part }
      dispatch(current, "props")
    } else if (!sameProps(last, props)) {
      dispatch(current, "props")
      if (
        node &&
        core.selectedKeys(part, last) !== core.selectedKeys(part, props)
      ) {
        listen(current)
      }
    }
    const joinField =
      fieldInstance &&
      author["data-slot"] !== "field-control" &&
      (typeof fieldControl !== "function" || fieldControl(props, instance))
        ? fieldInstance
        : undefined
    const authorId = typeof author.id === "string" ? author.id : undefined
    core.takeOwnId(
      part,
      authorId ?? (joinField ? core.fieldControlId(joinField.id) : undefined)
    )
    version = core.renderVersion(instance)
    shown = core.present(part, props)
    rendered = core.attrs(part, props)
    if (joinField) {
      activeFieldProps = {
        id: authorId,
        describedBy:
          (typeof author["aria-describedby"] === "string"
            ? author["aria-describedby"]
            : undefined) ?? rendered["aria-describedby"],
        label:
          typeof author["aria-label"] === "string"
            ? author["aria-label"]
            : undefined,
      }
      activeFieldPart = joinField.part("control", activeFieldProps)
      const fieldAttrs = core.attrs(activeFieldPart, activeFieldProps)
      const merged: Core.Attrs = { ...rendered }
      for (const key in fieldAttrs) {
        if (
          key !== "data-slot" &&
          fieldAttrs[key] !== undefined &&
          merged[key] === undefined
        ) {
          merged[key] = fieldAttrs[key]
        }
      }
      merged.id = fieldAttrs.id
      merged["aria-describedby"] = fieldAttrs["aria-describedby"]
      const ownLabel = rendered["aria-labelledby"]
      merged["aria-labelledby"] =
        ownLabel && !core.madeLabel(ownLabel)
          ? ownLabel
          : (fieldAttrs["aria-labelledby"] ?? ownLabel)
      rendered = merged
    } else {
      activeFieldPart = undefined
      activeFieldProps = empty
    }
    const toolbarSlot =
      toolbarItem &&
      toolbarScope &&
      author["data-slot"] !== "toolbar-button" &&
      author["data-slot"] !== "toolbar-input" &&
      rendered.role !== "menuitem"
        ? toolbarItem
        : undefined
    if (toolbarSlot && toolbarScope) {
      const toolbarInstance = toolbarScope.instance
      toolbarItemId ??= nextPartId(toolbarInstance)
      activeToolbarProps = {
        id: toolbarItemId,
        disabled:
          rendered.disabled !== undefined ||
          rendered["aria-disabled"] === "true" ||
          Boolean(author.disabled),
        groupDisabled: toolbarScope.disabled(),
      }
      activeToolbarPart = toolbarInstance.part(toolbarSlot, activeToolbarProps)
      const toolbarAttrs = core.attrs(activeToolbarPart, activeToolbarProps)
      const merged: Core.Attrs = { ...rendered }
      for (const key in toolbarAttrs) {
        if (
          key !== "data-slot" &&
          toolbarAttrs[key] !== undefined &&
          merged[key] === undefined
        ) {
          merged[key] = toolbarAttrs[key]
        }
      }
      if (toolbarAttrs.tabindex !== undefined) {
        merged.tabindex = toolbarAttrs.tabindex
      }
      rendered = merged
    } else {
      activeToolbarPart = undefined
      activeToolbarProps = empty
    }
    if (node && current) {
      if (swapped) {
        attach(node, current, true)
      } else {
        syncField(node)
        syncToolbar(node)
        if (shown) {
          scheduleBind(current)
        } else {
          unbindSlot()
          hide(node)
        }
      }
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
      } else if (key === "style") {
        hadStyle = true
        edit().style = mergeStyle(value, author.style)
      } else if (key === "checked") {
        delete edit().checked
        edit().defaultChecked = true
      } else if (booleanAutocorrect && key === "autocorrect") {
        edit().autocorrect =
          value === "off" ? false : value === "on" ? true : value
      } else if (
        key === "value" &&
        raw.type !== "checkbox" &&
        raw.type !== "radio" &&
        !valueRoles.has(raw.role ?? "") &&
        hasBind
      ) {
        initialValue ??= value
        delete edit().value
        edit().defaultValue = initialValue
      }
    }
    if (
      joinField &&
      rendered.name === undefined &&
      author.name === undefined &&
      nativeFormTags.has(handle.element.__rmxMixinElementType)
    ) {
      const name = optionOf(joinField, "name")
      if (typeof name === "string") {
        edit().name = name
      }
    }
    if (!shown) {
      if (isPassthrough(props)) {
        hadStyle = true
        edit().style = passthroughStyle(author.style)
      } else if (raw.hidden === undefined && !author.hidden) {
        edit().hidden = true
      }
    }
    if (
      isBrowser &&
      hadStyle &&
      raw.style === undefined &&
      !(!shown && isPassthrough(props)) &&
      !author.style
    ) {
      hadStyle = false
      edit().style = empty
    }
    return createElement(handle.element, patched ?? raw)
  }
}

export { createHost, empty }
export type { FieldControlMode, PassthroughMode, ToolbarItemMode }
