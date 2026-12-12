import type { Handle, RemixNode } from "@remix-run/component"
import type { ConfirmEntry, ConfirmOptions } from "@ui-sdk/core/dialog"
import {
  overlays as sharedOverlays,
  type Overlays,
} from "@ui-sdk/core/overlays"
import { toasterInternals, type Toaster } from "@ui-sdk/core/renderer"
import { createAlertDialog } from "./alert-dialog"
import {
  createToastRegion,
  type ToastItem,
  type ToastRegionOptions,
} from "./toast"

type ToastProps = Omit<ToastRegionOptions, "toaster"> & {
  class?: string
  "aria-label"?: string
  children?: (
    toast: ToastItem<RemixNode>["toast"],
    item: ToastItem<RemixNode>,
    region: ReturnType<typeof createToastRegion>
  ) => RemixNode
}

/**
 * Props for `OverlayHost`.
 * @experimental
 */
type OverlayHostProps = {
  /** The registry to render. Defaults to the shared `overlays`. */
  overlays?: Overlays
  /** Options and class for each hosted toast region. */
  toast?: ToastProps
}

/**
 * Renders what `toast()` and `confirm()` open, from anywhere in the app.
 * Mount it once near the root. A toast region you place takes over its toaster.
 * @experimental
 */
function OverlayHost(handle: Handle<OverlayHostProps>) {
  let registry: Overlays | undefined
  let stop: (() => void) | undefined
  handle.signal.addEventListener("abort", () => stop?.(), { once: true })

  return () => {
    const next = handle.props.overlays ?? sharedOverlays
    if (registry !== next) {
      handle.queueTask(() => {
        if (handle.signal.aborted) {
          return
        }
        stop?.()
        registry = next
        const release = next.attachHost()
        const unsubscribe = next.subscribe(() => handle.update())
        stop = () => {
          unsubscribe()
          release()
        }
        handle.update()
      })
      return null
    }
    return registry.entries().map((entry) => {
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
  handle: Handle<{ toaster: Toaster<RemixNode>; toast?: ToastProps }>
) {
  const { toaster } = handle.props
  const internals = toasterInternals(toaster)
  let placed = internals.hasPlacedRegion()
  const unsubscribe = toaster.subscribe(() => {
    const next = internals.hasPlacedRegion()
    if (placed !== next) {
      placed = next
      handle.update()
    }
  })
  handle.signal.addEventListener("abort", unsubscribe, { once: true })

  return () =>
    placed ? null : (
      <HostedToastRegion toaster={toaster} toast={handle.props.toast} />
    )
}

function HostedToastRegion(
  handle: Handle<{ toaster: Toaster<RemixNode>; toast?: ToastProps }>
) {
  const { toaster } = handle.props
  let toast = handle.props.toast
  function regionOptions(props?: ToastProps) {
    const {
      class: _class,
      "aria-label": label,
      children: _children,
      ...options
    } = props ?? {}
    return { ...options, label, toaster, placed: false }
  }
  const region = createToastRegion(handle, {
    ...regionOptions(toast),
    onChange: () => handle.update(),
  })

  return () => {
    const next = handle.props.toast
    if (toast !== next) {
      toast = next
      handle.queueTask(() => {
        if (handle.signal.aborted) {
          return
        }
        region.instance.setOptions({
          ...regionOptions(next),
          id: region.instance.id,
        })
      })
    }
    const items = region.region.toasts as readonly ToastItem<RemixNode>[]
    return (
      <section class={toast?.class} mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {items.map((entry) => {
            const item = entry.toast
            if (toast?.children) {
              return toast.children(item, entry, region)
            }
            const { id, title, description, action, cancel } = item
            const actionMix = region.mix.action({
              id: `action-${id}`,
              toast: id,
            })
            return (
              <li key={id} class="toast" mix={region.mix.root({ id })}>
                {title != null ? (
                  <div mix={region.mix.title({ id })}>{title}</div>
                ) : null}
                {description != null ? (
                  <div mix={region.mix.description({ id })}>{description}</div>
                ) : null}
                {action ? (
                  action.href ? (
                    <a href={action.href} mix={actionMix}>
                      {action.label}
                    </a>
                  ) : (
                    <button type="button" mix={actionMix}>
                      {action.label}
                    </button>
                  )
                ) : null}
                {cancel ? (
                  <button
                    type="button"
                    mix={region.mix.close({
                      id: `close-${id}`,
                      toast: id,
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
  const { title, description, cancelLabel, confirmLabel } = (entry.payload ??
    {}) as Partial<ConfirmOptions>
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
    onPresent: () => handle.update(),
  })
  handle.signal.addEventListener("abort", finish, { once: true })
  handle.queueTask(() => {
    if (!handle.signal.aborted) {
      entry.open()
    }
  })

  return () =>
    dialog.open ? (
      <div mix={dialog.mix.content()}>
        <h2 mix={dialog.mix.title()}>{title}</h2>
        {description ? (
          <p mix={dialog.mix.description()}>{description}</p>
        ) : null}
        <div>
          <button mix={dialog.mix.close()}>{cancelLabel ?? "Cancel"}</button>
          <button mix={dialog.mix.close({ value: "confirm" })}>
            {confirmLabel ?? "Continue"}
          </button>
        </div>
      </div>
    ) : null
}

export { OverlayHost, type OverlayHostProps }
