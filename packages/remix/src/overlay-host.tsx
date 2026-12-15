import type { Handle, Props, RemixNode } from "@remix-run/component"
import type { ConfirmEntry, ConfirmOptions } from "@ui-sdk/core/dialog"
import {
  overlays as sharedOverlays,
  type Overlays,
} from "@ui-sdk/core/overlays"
import { schemaOf, toasterInternals, type Toaster } from "@ui-sdk/core/renderer"
import { toastRegion as toastRegionPrimitive } from "@ui-sdk/core/toast"
import { createAlertDialog } from "./alert-dialog"
import {
  createToastRegion,
  type ToastItem,
  type ToastRegion,
  type ToastRegionOptions,
} from "./toast"

/**
 * Options and element attributes for hosted toast regions rendered by `OverlayHost`.
 * @experimental
 */
type OverlayHostToastProps = Omit<ToastRegionOptions, "toaster"> &
  Omit<Props<"section">, "children"> & {
    children?: (
      toast: ToastItem<RemixNode>["toast"],
      item: ToastItem<RemixNode>,
      region: ToastRegion<RemixNode>
    ) => RemixNode
  }

/**
 * Registry and hosted toast region configuration for `OverlayHost`.
 * @experimental
 */
type OverlayHostProps = {
  /** The registry to render. Defaults to the shared `overlays`. */
  overlays?: Overlays
  /** Options and attributes for each hosted toast region. */
  toast?: OverlayHostToastProps
}

/**
 * Renders what `toast()` and `confirm()` open, from anywhere in the app.
 * Mount it once near the root. A toast region you place takes over its toaster.
 * @experimental
 */
function OverlayHost(handle: Handle<OverlayHostProps>) {
  let attached: Overlays | undefined
  let stop: (() => void) | undefined
  let taskQueued = false

  function attach(next: Overlays) {
    if (handle.signal.aborted || attached === next) {
      return
    }
    const previous = attached
    stop?.()
    attached = next
    const release = next.attachHost()
    const unsubscribe = next.subscribe(() => {
      if (!handle.signal.aborted) {
        handle.update()
      }
    })
    stop = () => {
      unsubscribe()
      release()
    }
    if (previous || next.entries().length > 0) {
      handle.update()
    }
  }

  function sync() {
    if (taskQueued) {
      return
    }
    taskQueued = true
    handle.queueTask(() => {
      taskQueued = false
      attach(handle.props.overlays ?? sharedOverlays)
    })
  }

  handle.signal.addEventListener("abort", () => stop?.(), { once: true })
  sync()

  return () => {
    const next = handle.props.overlays ?? sharedOverlays
    if (attached && attached !== next) {
      sync()
    }
    if (!attached) {
      return null
    }
    return attached.entries().map((entry) => {
      if (entry.type === "toaster") {
        const { toaster } = entry.data as { toaster: Toaster<RemixNode> }
        return (
          <HostedToaster
            key={entry.id}
            toaster={toaster}
            toast={handle.props.toast}
          />
        )
      }
      if (entry.type === "confirm") {
        return (
          <HostedConfirm key={entry.id} entry={entry.data as ConfirmEntry} />
        )
      }
      return null
    })
  }
}

function HostedToaster(
  handle: Handle<{
    toaster: Toaster<RemixNode>
    toast?: OverlayHostToastProps
  }>
) {
  const { toaster } = handle.props
  const internals = toasterInternals(toaster)
  let placed = internals.hasPlacedRegion()

  handle.queueTask(() => {
    if (handle.signal.aborted) {
      return
    }
    const sync = () => {
      if (handle.signal.aborted) {
        return
      }
      const next = internals.hasPlacedRegion()
      if (placed !== next) {
        placed = next
        handle.update()
      }
    }
    const unsubscribe = toaster.subscribe(sync)
    sync()
    handle.signal.addEventListener("abort", unsubscribe, { once: true })
  })

  return () =>
    placed ? null : (
      <HostedToastRegion toaster={toaster} toast={handle.props.toast} />
    )
}

const toastOptionKeys = new Set(
  Object.keys(schemaOf(toastRegionPrimitive).options)
)

function splitToastProps(
  toast: OverlayHostToastProps | undefined,
  toaster: Toaster<RemixNode>
) {
  const options: Record<string, unknown> = { toaster, placed: false }
  const rest: Record<string, unknown> = {}
  let children: OverlayHostToastProps["children"]
  if (toast) {
    const { children: renderToast, ...restProps } = toast
    children = renderToast
    for (const [key, value] of Object.entries(restProps)) {
      if (toastOptionKeys.has(key)) {
        options[key] = value
      } else {
        rest[key] = value
      }
    }
    if (options.label === undefined && typeof rest["aria-label"] === "string") {
      options.label = rest["aria-label"]
    }
  }
  return {
    options: options as Omit<ToastRegionOptions, "toaster"> & {
      toaster: Toaster<RemixNode>
      placed: false
      label?: string
    },
    children,
    rest,
  }
}

function HostedToastRegion(
  handle: Handle<{
    toaster: Toaster<RemixNode>
    toast?: OverlayHostToastProps
  }>
) {
  const { toaster } = handle.props
  const initial = splitToastProps(handle.props.toast, toaster).options
  let appliedOptionKeys = Object.keys(initial)
  const region = createToastRegion(handle, initial)

  return () => {
    const { options, children, rest } = splitToastProps(
      handle.props.toast,
      toaster
    )
    const patch: Record<string, unknown> = { ...options }
    for (const key of appliedOptionKeys) {
      if (!(key in patch)) {
        patch[key] = undefined
      }
    }
    appliedOptionKeys = Object.keys(options)
    region.setOptions(patch)
    const { mix, ...sectionProps } = rest
    const section = region.region()
    const items = section.state.toasts
    return (
      <section
        {...sectionProps}
        mix={mix ? [section, ...(Array.isArray(mix) ? mix : [mix])] : section}
      >
        <ol mix={region.list()}>
          {items.map((entry) => {
            const item = entry.toast
            if (children) {
              return children(item, entry, region)
            }
            const { id, title, description, action, cancel } = item
            const root = region.root({ id })
            const actionPart = root.action({
              id: `${region.instance.id}-action-${id}`,
            })
            return (
              <li key={id} mix={root}>
                <div>
                  {title != null ? <div mix={root.title()}>{title}</div> : null}
                  {description != null ? (
                    <div mix={root.description()}>{description}</div>
                  ) : null}
                </div>
                {action ? (
                  action.href ? (
                    <a href={action.href} mix={actionPart}>
                      {action.label}
                    </a>
                  ) : (
                    <button type="button" mix={actionPart}>
                      {action.label}
                    </button>
                  )
                ) : null}
                {cancel ? (
                  <button
                    type="button"
                    mix={root.close({
                      id: `${region.instance.id}-close-${id}`,
                      action: cancel.onCancel,
                    })}
                  >
                    {cancel.label}
                  </button>
                ) : null}
              </li>
            )
          })}
        </ol>
      </section>
    )
  }
}

function HostedConfirm(handle: Handle<{ entry: ConfirmEntry }>) {
  const { entry } = handle.props
  const payload: Partial<ConfirmOptions> = entry.payload ?? {}
  const { title, description, cancelLabel, confirmLabel } = payload
  let done = false
  const finish = () => {
    if (!done) {
      done = true
      entry.done()
    }
  }
  const dialog = createAlertDialog(handle, {
    controller: entry.controller,
    onOpenChangeComplete(open) {
      if (!open) {
        finish()
      }
    },
  })
  handle.signal.addEventListener("abort", finish, { once: true })
  handle.queueTask(() => {
    if (!handle.signal.aborted) {
      entry.open()
    }
  })

  const content = dialog.content()
  return () =>
    content.present ? (
      <div mix={content}>
        <h2 mix={dialog.title()}>{title}</h2>
        {description ? <p mix={dialog.description()}>{description}</p> : null}
        <div>
          <button mix={dialog.close()}>{cancelLabel ?? "Cancel"}</button>
          <button mix={dialog.close({ value: "confirm" })}>
            {confirmLabel ?? "Continue"}
          </button>
        </div>
      </div>
    ) : null
}

export { OverlayHost, type OverlayHostProps, type OverlayHostToastProps }
