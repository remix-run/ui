import { on, ref, type Handle } from "remix/component"
import { createAlertDialog, createConfirm } from "@ui-sdk/remix/alert-dialog"
import {
  createOverlays,
  OverlayHost,
  type OverlayHostProps,
} from "@ui-sdk/remix/overlays"
import { createToaster } from "@ui-sdk/remix/toast"
import { CircleCheck } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const names = ["Acme", "Globex", "Initech"]

function Example(handle: Handle) {
  const overlays = createOverlays()
  const toast = createToaster<string>({ overlays })
  const confirm = createConfirm({ overlays })
  const dialog = createAlertDialog(handle, {
    controller: confirm.controller,
  })
  let projects = names
  let reset: HTMLButtonElement | undefined
  const resetRef = ref((button: HTMLButtonElement) => {
    reset = button
  })

  handle.signal.addEventListener("abort", () => toast.dismiss(), { once: true })

  async function remove(name: string, button: HTMLButtonElement) {
    const confirmed = await confirm({
      title: `Delete ${name}?`,
      description:
        "The project and its files will be deleted for everyone on your team.",
      confirmLabel: "Delete",
      cancelLabel: "Cancel",
    })
    if (!confirmed || handle.signal.aborted) {
      return
    }
    const row = button.closest("li")
    const next = (
      row?.nextElementSibling ?? row?.previousElementSibling
    )?.querySelector("button")
    ;(next ?? reset)?.focus()
    projects = projects.filter((project) => project !== name)
    handle.update()
    toast.success(`${name} deleted`, { priority: "assertive" })
  }

  const toastOptions: OverlayHostProps["toast"] = {
    children(item, _state, region) {
      const root = region.root({ id: item.id })
      return (
        <li key={item.id} mix={root}>
          <Icon icon={CircleCheck} data-show="success" />
          <div mix={root.title()}>{item.title}</div>
        </li>
      )
    },
  }

  return () => {
    const content = dialog.content()
    const payload = content.state.payload
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={[
              resetRef,
              on("click", () => {
                projects = names
                handle.update()
              }),
            ]}
          >
            Reset Projects
          </button>
        </div>
        <ul data-slot="list" aria-label="Projects">
          {projects.map((name) => (
            <li data-slot="row" key={name}>
              {name}
              <button
                type="button"
                data-size="sm"
                aria-label={`Delete ${name}`}
                mix={on("click", (event) => remove(name, event.currentTarget))}
              >
                Delete
              </button>
            </li>
          ))}
          {!projects.length && <li data-slot="row">All projects deleted.</li>}
        </ul>
        <OverlayHost overlays={overlays} toast={toastOptions} />
        <div mix={dialog.backdrop()} />
        <div mix={content}>
          <div data-slot="stack">
            <h2 mix={dialog.title()}>{payload?.title}</h2>
            <p mix={dialog.description()}>{payload?.description}</p>
          </div>
          <div data-slot="row">
            <button mix={dialog.close()}>{payload?.cancelLabel}</button>
            <button
              data-variant="solid"
              mix={dialog.close({ value: "confirm" })}
            >
              {payload?.confirmLabel}
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
