import type { Handle } from "remix/component"
import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"

function Example(handle: Handle) {
  let attempts = 0

  async function deleteProject() {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    if (attempts++ === 0) {
      throw new Error("Couldn't delete the project.")
    }
  }

  const dialog = createAlertDialog(handle, {
    pendingAnnouncement: "Deleting project",
  })
  const remove = dialog.close({ value: "confirm", action: deleteProject })

  return () => {
    const { error, pending } = remove.state
    return (
      <div data-slot="stack">
        <button mix={dialog.trigger()}>Delete Project</button>
        <div mix={dialog.backdrop()} />
        <div mix={dialog.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.title()}>Delete project?</h2>
            <p mix={dialog.description()}>
              This permanently deletes the project, its files and its deployment
              history for everyone on your team.
            </p>
          </div>
          <div data-slot="stack">
            <p data-slot="hint" role="alert">
              {error instanceof Error && error.message}
            </p>
            <div data-slot="row">
              <button mix={dialog.close()}>Cancel</button>
              <button data-variant="solid" mix={remove}>
                {pending ? "Deleting…" : error ? "Try Again" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
