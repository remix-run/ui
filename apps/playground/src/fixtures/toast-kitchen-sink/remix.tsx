import { createRoot, type Handle } from "@remix-run/component"
import { createToastRegion } from "@ui-sdk/remix/toast"
import { classes, createShell } from "./shell"

function Region(handle: Handle<{ shell: ReturnType<typeof createShell> }>) {
  const { shell } = handle.props
  const region = createToastRegion(handle, {
    toaster: shell.toast,
    ...shell.options(),
    onChange: () => handle.update(),
  })

  shell.onChange(() => {
    region.instance.setOptions({
      toaster: shell.toast,
      ...shell.options(),
      id: region.instance.id,
    })
    handle.update()
  })

  return () => (
    <section class={classes.region} mix={region.mix.region()}>
      <ol mix={region.mix.list()}>
        {region.region.toasts.map(({ toast }) => {
          const props = { id: toast.id }
          const action = { id: `action-${toast.id}`, toast: toast.id }
          const state = region.action(action)
          const label = state.pending
            ? "…"
            : state.error
              ? "Retry"
              : String(toast.action?.label ?? "")
          return (
            <li
              key={toast.id}
              class={classes.toast}
              mix={region.mix.root(props)}
            >
              <div class={classes.content}>
                {toast.title != null && (
                  <div class={classes.title} mix={region.mix.title(props)}>
                    {String(toast.title)}
                  </div>
                )}
                {toast.description != null && (
                  <div
                    class={classes.description}
                    mix={region.mix.description(props)}
                  >
                    {String(toast.description)}
                  </div>
                )}
              </div>
              {toast.action &&
                (toast.action.href ? (
                  <a
                    class={classes.action}
                    href={toast.action.href}
                    mix={region.mix.action(action)}
                  >
                    {label}
                  </a>
                ) : (
                  <button
                    class={classes.action}
                    mix={region.mix.action(action)}
                  >
                    {label}
                  </button>
                ))}
              {toast.cancel && (
                <button
                  class={classes.close}
                  mix={region.mix.close({
                    id: `cancel-${toast.id}`,
                    toast: toast.id,
                    action: toast.cancel.onCancel,
                  })}
                >
                  {String(toast.cancel.label)}
                </button>
              )}
              <button
                class={classes.close}
                aria-label="Close"
                mix={region.mix.close({
                  id: `close-${toast.id}`,
                  toast: toast.id,
                })}
              >
                ×
              </button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function mount(root: HTMLElement) {
  const shell = createShell(root)
  createRoot(shell.slot).render(<Region shell={shell} />)
}

export { mount }
