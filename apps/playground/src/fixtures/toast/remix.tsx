import { createRoot, on, type Handle } from "remix/component"
import { confirm } from "@ui-sdk/remix/alert-dialog"
import { createDialog } from "@ui-sdk/remix/dialog"
import { OverlayHost } from "@ui-sdk/remix/overlays"
import { createToastRegion, type Toaster } from "@ui-sdk/remix/toast"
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
  })

  return () => {
    const regionPart = region.region()
    const items = regionPart.state.toasts
    return (
      <section class="toast-region" mix={regionPart}>
        <ol mix={region.list()}>
          {items.map((item) => {
            const t = item.toast
            const root = region.root({ id: t.id })
            return (
              <li key={t.id} class="toast" mix={root}>
                {t.title != null ? (
                  <div class="toast-title" mix={root.title()}>
                    {t.title}
                  </div>
                ) : null}
                {t.description != null ? (
                  <div class="toast-description" mix={root.description()}>
                    {t.description}
                  </div>
                ) : null}
                {t.action ? (
                  t.action.href ? (
                    <a
                      href={t.action.href}
                      class="toast-action"
                      mix={root.action({
                        id: `action-${t.id}`,
                      })}
                    >
                      {t.action.label}
                    </a>
                  ) : (
                    <button
                      type="button"
                      class="toast-action"
                      mix={root.action({
                        id: `action-${t.id}`,
                      })}
                    >
                      {t.action.label}
                    </button>
                  )
                ) : null}
                <button
                  type="button"
                  class="toast-close"
                  mix={root.close({
                    id: `close-${t.id}`,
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
  const dialog = createDialog(handle)

  return () => {
    const dialogContent = dialog.content()
    return (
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
        <button mix={dialog.trigger()}>{toastFixture.dialog.trigger}</button>
        {dialogContent.present ? (
          <div class="dialog" mix={dialogContent}>
            <h2 class="title" mix={dialog.title()}>
              {toastFixture.dialog.title}
            </h2>
            <button
              mix={on("click", () => {
                toasts.basic()
              })}
            >
              {toastFixture.dialog.toast}
            </button>
            <button mix={dialog.close()}>{toastFixture.dialog.close}</button>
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
          <OverlayHost
            toast={{
              ...toastOptions(),
              class: "toast-region",
              children: (item, _, region) => {
                const { id, title, description, action, cancel } = item
                const root = region.root({ id })
                const actionPart = root.action({
                  id: `${region.instance.id}-action-${id}`,
                })
                return (
                  <li key={id} class="toast" mix={root}>
                    {title != null ? (
                      <div class="toast-title" mix={root.title()}>
                        {title}
                      </div>
                    ) : null}
                    {description != null ? (
                      <div class="toast-description" mix={root.description()}>
                        {description}
                      </div>
                    ) : null}
                    {action ? (
                      action.href ? (
                        <a
                          href={action.href}
                          class="toast-action"
                          mix={actionPart}
                        >
                          {action.label}
                        </a>
                      ) : (
                        <button
                          type="button"
                          class="toast-action"
                          mix={actionPart}
                        >
                          {action.label}
                        </button>
                      )
                    ) : null}
                    {cancel ? (
                      <button
                        type="button"
                        class="toast-close"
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
              },
            }}
          />
        ) : (
          <ToastRegionView toaster={toasts.toast} />
        )}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
