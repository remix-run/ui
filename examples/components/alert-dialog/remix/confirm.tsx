import { on, ref, type Handle } from "remix/component"
import { createAlertDialog, createConfirm } from "@ui-sdk/remix/alert-dialog"

const initialProjects = ["Acme", "Globex", "Initech"]

function Example(handle: Handle) {
  const confirm = createConfirm<{ name: string }>()
  let projects = initialProjects
  let reset: HTMLButtonElement | undefined
  const dialog = createAlertDialog(handle, {
    controller: confirm.controller,
  })

  async function remove(name: string, button: HTMLButtonElement) {
    if (!(await confirm({ name }))) {
      return
    }
    const row = button.closest("li")
    const next = (
      row?.nextElementSibling ?? row?.previousElementSibling
    )?.querySelector("button")
    ;(next ?? reset)?.focus()
    projects = projects.filter((project) => project !== name)
    handle.update()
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
              ref((button: HTMLButtonElement) => {
                reset = button
              }),
              on("click", () => {
                projects = initialProjects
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
          {projects.length === 0 && (
            <li data-slot="row">All projects deleted.</li>
          )}
        </ul>
        <div mix={dialog.backdrop()} />
        <div mix={content}>
          <div data-slot="stack">
            <h2 mix={dialog.title()}>Delete {payload?.name}?</h2>
            <p mix={dialog.description()}>
              The project and its files will be deleted for everyone on your
              team.
            </p>
          </div>
          <div data-slot="row">
            <button mix={dialog.close()}>Cancel</button>
            <button
              data-variant="solid"
              mix={dialog.close({ value: "confirm" })}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
