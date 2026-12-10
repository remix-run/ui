import { createRoot, on, type Handle } from "@remix-run/component"
import type { ConfirmEntry, ConfirmOptions } from "@ui-sdk/core/dialog"
import { overlays } from "@ui-sdk/core/overlays"
import { toasterInternals, type Toaster } from "@ui-sdk/core/renderer"
import type { Toast, ToastItem } from "@ui-sdk/core/toast"
import { confirm, createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createToastRegion } from "@ui-sdk/remix/toast"
import { toastFixture, toastOptions, usesHost } from "tests/fixtures/toast.ts"
import { createFixtureToasts } from "./shared"

let record: (action: string) => void = () => {}
const toasts = createFixtureToasts<string>((action) => record(action))

function ToastRegionView(
  handle: Handle<{
    toaster: Toaster<string>
    placed: boolean
    hosted?: boolean
  }>
) {
  const region = createToastRegion(handle, {
    toaster: handle.props.toaster,
    ...toastOptions(),
    ...(handle.props.placed ? { placed: true } : { placed: false }),
    onChange: () => handle.update(),
  } as Parameters<typeof createToastRegion>[1])

  return () => {
    const { hosted } = handle.props
    const items = (region.region.toasts ?? []) as readonly ToastItem<string>[]
    return (
      <section class="toast-region" mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {items.map((item) => {
            const t = item.toast as Toast<string>
            return (
              <li key={t.id} class="toast" mix={region.mix.root({ id: t.id })}>
                {t.title != null ? (
                  <div
                    class={hosted ? undefined : "toast-title"}
                    mix={region.mix.title({ id: t.id })}
                  >
                    {t.title}
                  </div>
                ) : null}
                {t.description != null ? (
                  <div
                    class={hosted ? undefined : "toast-description"}
                    mix={region.mix.description({ id: t.id })}
                  >
                    {t.description}
                  </div>
                ) : null}
                {t.action ? (
                  t.action.href ? (
                    <a
                      href={t.action.href}
                      class={hosted ? undefined : "toast-action"}
                      mix={region.mix.action({
                        id: `action-${t.id}`,
                        toast: t.id,
                      })}
                    >
                      {t.action.label}
                    </a>
                  ) : (
                    <button
                      type="button"
                      class={hosted ? undefined : "toast-action"}
                      mix={region.mix.action({
                        id: `action-${t.id}`,
                        toast: t.id,
                      })}
                    >
                      {t.action.label}
                    </button>
                  )
                ) : null}
                {hosted ? (
                  t.cancel ? (
                    <button
                      type="button"
                      mix={region.mix.close({
                        id: `close-${t.id}`,
                        toast: t.id,
                        action: t.cancel.onCancel,
                      })}
                    >
                      {t.cancel.label}
                    </button>
                  ) : null
                ) : (
                  <button
                    type="button"
                    class="toast-close"
                    mix={region.mix.close({
                      id: `close-${t.id}`,
                      toast: t.id,
                    })}
                  >
                    {toastFixture.dismiss}
                  </button>
                )}
              </li>
            )
          })}
        </ol>
      </section>
    )
  }
}

function HostedToaster(handle: Handle<{ toaster: Toaster<string> }>) {
  const { toaster } = handle.props
  const unsub = toaster.subscribe(() => handle.update())
  handle.signal.addEventListener("abort", unsub, { once: true })

  return () => {
    if (toasterInternals(toaster).hasPlacedRegion()) {
      return null
    }
    return <ToastRegionView toaster={toaster} placed={false} hosted />
  }
}

function HostedConfirm(handle: Handle<{ entry: ConfirmEntry }>) {
  const { entry } = handle.props
  const dialog = createAlertDialog(handle, {
    controller: entry.controller,
    onOpenChangeComplete: (open) => {
      if (!open) {
        entry.done()
      }
    },
    onPresent: () => handle.update(),
  })
  queueMicrotask(() => {
    if (!handle.signal.aborted) {
      entry.open()
    }
  })

  return () => {
    const question = (entry.payload ?? {}) as Partial<ConfirmOptions>
    return dialog.open ? (
      <div mix={dialog.mix.content()}>
        <h2 mix={dialog.mix.title()}>{question.title}</h2>
        {question.description ? (
          <p mix={dialog.mix.description()}>{question.description}</p>
        ) : null}
        <div>
          <button mix={dialog.mix.close()}>
            {question.cancelLabel ?? "Cancel"}
          </button>
          <button mix={dialog.mix.close({ value: "confirm" })}>
            {question.confirmLabel ?? "Continue"}
          </button>
        </div>
      </div>
    ) : null
  }
}

function OverlayHost(handle: Handle) {
  const detach = overlays.attachHost()
  const unsub = overlays.subscribe(() => handle.update())
  handle.signal.addEventListener(
    "abort",
    () => {
      unsub()
      detach()
    },
    { once: true }
  )

  return () =>
    overlays.entries().map((entry) => {
      if (entry.type === "toaster") {
        const { toaster } = entry.data as { toaster: Toaster<string> }
        return <HostedToaster key={entry.id} toaster={toaster} />
      }
      if (entry.type === "confirm") {
        return (
          <HostedConfirm key={entry.id} entry={entry.data as ConfirmEntry} />
        )
      }
      return null
    })
}

function Fixture(handle: Handle) {
  let action = ""
  const setAction = (next: string) => {
    action = next
    handle.update()
  }
  record = setAction
  const host = usesHost()
  const dialog = createDialog(handle, {
    onPresent: () => handle.update(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button mix={on("click", toasts.basic)}>
        {toastFixture.basic.trigger}
      </button>
      <button mix={on("click", toasts.success)}>
        {toastFixture.success.trigger}
      </button>
      <button mix={on("click", toasts.error)}>
        {toastFixture.error.trigger}
      </button>
      <button mix={on("click", toasts.promise)}>
        {toastFixture.promise.trigger}
      </button>
      <button mix={dialog.mix.trigger()}>{toastFixture.dialog.trigger}</button>
      {dialog.open ? (
        <div class="dialog" mix={dialog.mix.content()}>
          <h2 class="title" mix={dialog.mix.title()}>
            {toastFixture.dialog.title}
          </h2>
          <button mix={on("click", toasts.basic)}>
            {toastFixture.dialog.toast}
          </button>
          <button mix={dialog.mix.close()}>{toastFixture.dialog.close}</button>
        </div>
      ) : null}
      {host ? (
        <button
          mix={on("click", async () => {
            const {
              title,
              confirm: confirmLabel,
              cancel,
            } = toastFixture.confirm
            const yes = await confirm({
              title,
              confirmLabel,
              cancelLabel: cancel,
            })
            setAction(yes ? "confirmed" : "declined")
          })}
        >
          {toastFixture.confirm.trigger}
        </button>
      ) : null}
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      {host ? (
        <OverlayHost />
      ) : (
        <ToastRegionView toaster={toasts.toast} placed />
      )}
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
