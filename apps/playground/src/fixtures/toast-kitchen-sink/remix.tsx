import { createRoot, type Handle } from "remix/component"
import { createToastRegion } from "@ui-sdk/remix/toast"
import { classes, createShell } from "./shell"

function Region(handle: Handle<{ shell: ReturnType<typeof createShell> }>) {
  const { shell } = handle.props
  const region = createToastRegion(handle, {
    toaster: shell.toast,
    ...shell.options(),
  })

  shell.onChange(() => handle.update())

  return () => {
    region.setOptions(shell.options())
    const regionPart = region.region()
    return (
      <section class={classes.region} mix={regionPart}>
        <ol mix={region.list()}>
          {regionPart.state.toasts.map(({ toast }) => {
            const root = region.root({ id: toast.id })
            const action = root.action({ id: `action-${toast.id}` })
            const label = action.state.pending
              ? "…"
              : action.state.error
                ? "Retry"
                : String(toast.action?.label ?? "")
            return (
              <li key={toast.id} class={classes.toast} mix={root}>
                <div class={classes.content}>
                  {toast.title != null && (
                    <div class={classes.title} mix={root.title()}>
                      {String(toast.title)}
                    </div>
                  )}
                  {toast.description != null && (
                    <div class={classes.description} mix={root.description()}>
                      {String(toast.description)}
                    </div>
                  )}
                </div>
                {toast.action &&
                  (toast.action.href ? (
                    <a
                      class={classes.action}
                      href={toast.action.href}
                      mix={action}
                    >
                      {label}
                    </a>
                  ) : (
                    <button class={classes.action} mix={action}>
                      {label}
                    </button>
                  ))}
                {toast.cancel && (
                  <button
                    class={classes.close}
                    mix={root.close({
                      id: `cancel-${toast.id}`,
                      action: toast.cancel.onCancel,
                    })}
                  >
                    {String(toast.cancel.label)}
                  </button>
                )}
                <button
                  class={classes.close}
                  aria-label="Close"
                  mix={root.close({
                    id: `close-${toast.id}`,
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
}

function mount(root: HTMLElement) {
  const shell = createShell(root)
  createRoot(shell.slot).render(<Region shell={shell} />)
}

export { mount }
