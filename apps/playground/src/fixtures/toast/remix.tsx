import { createRoot, on, type Handle } from "@remix-run/component"
import type { Toaster } from "@ui-sdk/core/renderer"
import type { Toast, ToastItem } from "@ui-sdk/core/toast"
import { confirm } from "@ui-sdk/remix/alert-dialog"
import { createDialog } from "@ui-sdk/remix/dialog"
import { OverlayHost } from "@ui-sdk/remix/overlays"
import { createToastRegion } from "@ui-sdk/remix/toast"
import { toastFixture, toastOptions, usesHost } from "tests/fixtures/toast.ts"
import { createFixtureToasts } from "./shared"

function ToastRegionView(
  handle: Handle<{
    toaster: Toaster<string>
  }>
) {
  const region = createToastRegion(handle, {
    toaster: handle.props.toaster,
    ...toastOptions(),
    onChange: () => handle.update(),
  })

  return () => {
    const items = (region.region.toasts ?? []) as readonly ToastItem<string>[]
    return (
      <section class="toast-region" mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {items.map((item) => {
            const t = item.toast as Toast<string>
            return (
              <li key={t.id} class="toast" mix={region.mix.root({ id: t.id })}>
                {t.title != null ? (
                  <div class="toast-title" mix={region.mix.title({ id: t.id })}>
                    {t.title}
                  </div>
                ) : null}
                {t.description != null ? (
                  <div
                    class="toast-description"
                    mix={region.mix.description({ id: t.id })}
                  >
                    {t.description}
                  </div>
                ) : null}
                {t.action ? (
                  t.action.href ? (
                    <a
                      href={t.action.href}
                      class="toast-action"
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
                      class="toast-action"
                      mix={region.mix.action({
                        id: `action-${t.id}`,
                        toast: t.id,
                      })}
                    >
                      {t.action.label}
                    </button>
                  )
                ) : null}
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
              </li>
            )
          })}
        </ol>
      </section>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  const setAction = (next: string) => {
    action = next
    handle.update()
  }
  const toasts = createFixtureToasts<string>(setAction)
  const host = usesHost()
  const dialog = createDialog(handle, {
    onPresent: () => handle.update(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button
        mix={on("click", () => {
          toasts.basic()
        })}
      >
        {toastFixture.basic.trigger}
      </button>
      <button
        mix={on("click", () => {
          toasts.success()
        })}
      >
        {toastFixture.success.trigger}
      </button>
      <button
        mix={on("click", () => {
          toasts.error()
        })}
      >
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
          <button
            mix={on("click", () => {
              toasts.basic()
            })}
          >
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
        <OverlayHost toast={{ ...toastOptions(), class: "toast-region" }} />
      ) : (
        <ToastRegionView toaster={toasts.toast} />
      )}
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
