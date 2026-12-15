import { on, ref, type Handle } from "remix/component"
import {
  shortcuts,
  createShortcut,
  createShortcutHint,
} from "@ui-sdk/remix/shortcuts"
import { createDialog, createDialogController } from "@ui-sdk/remix/dialog"

function Example(handle: Handle) {
  const tasks = ["Renew the domain", "Reply to Ada"]
  const controller = createDialogController()
  const dialog = createDialog(handle, {
    controller,
  })
  let form: HTMLFormElement | undefined
  const hint = createShortcutHint(handle, "mod+enter")
  createShortcut(handle, "c", () => controller.open(), {
    scope: "tasks",
    description: "New task",
  })
  createShortcut(handle, "mod+enter", () => form?.requestSubmit(), {
    layer: () => form,
    description: "Add the task",
  })
  handle.signal.addEventListener("abort", () =>
    shortcuts.setScope("tasks", false)
  )

  const content = dialog.content()
  return () => (
    <div
      data-slot="todo"
      mix={[
        on("focusin", () => shortcuts.setScope("tasks", true)),
        on("focusout", () => shortcuts.setScope("tasks", false)),
      ]}
    >
      <ul aria-label="Tasks" tabindex={0} data-slot="list">
        {tasks.map((task, i) => (
          <li key={i}>{task}</li>
        ))}
      </ul>
      <button mix={dialog.trigger()} aria-keyshortcuts="C">
        New Task{" "}
        <kbd data-slot="kbd" aria-hidden="true">
          C
        </kbd>
      </button>
      {content.present && (
        <>
          <div mix={dialog.backdrop()} />
          <div mix={content}>
            <h2 mix={dialog.title()}>New task</h2>
            <form
              data-slot="stack"
              mix={[
                ref((node) => {
                  form = node
                  return () => {
                    form = undefined
                  }
                }),
                on("submit", (e) => {
                  e.preventDefault()
                  tasks.push(String(new FormData(e.currentTarget).get("title")))
                  controller.close()
                }),
              ]}
            >
              <label>
                Title
                <input name="title" required placeholder="Book flights" />
              </label>
              <label>
                Notes
                <textarea name="notes" rows={3} />
              </label>
              <div data-slot="row">
                <button mix={dialog.close()}>Cancel</button>
                <button
                  data-variant="solid"
                  type="submit"
                  aria-keyshortcuts={hint.state.ariaKeyshortcuts}
                >
                  Add Task{" "}
                  <kbd aria-hidden="true" data-slot="kbd">
                    {hint.state.text}
                  </kbd>
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  )
}

export { Example }
