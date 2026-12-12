import { on, type Handle } from "@remix-run/component"
import { useShortcut, useShortcutHint } from "@ui-sdk/remix/shortcuts"

function Example(handle: Handle) {
  let tasks = ["Book the flights"]
  const past: string[][] = []
  const future: string[][] = []
  function undo() {
    if (!past.length) {
      return
    }
    future.push(tasks)
    tasks = past.pop()!
    handle.update()
  }
  function redo() {
    if (!future.length) {
      return
    }
    past.push(tasks)
    tasks = future.pop()!
    handle.update()
  }
  useShortcut(handle, "mod+z", undo, {
    allowInInput: false,
    description: "Undo",
  })
  useShortcut(handle, "mod+shift+z mod+y", redo, {
    allowInInput: false,
    description: "Redo",
  })
  const undoHint = useShortcutHint(handle, "mod+z")
  const redoHint = useShortcutHint(handle, "mod+shift+z mod+y")

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", undo)}
          aria-keyshortcuts={undoHint().ariaKeyshortcuts}
        >
          Undo
          <kbd aria-hidden="true" data-slot="kbd">
            {undoHint().text}
          </kbd>
        </button>
        <button
          type="button"
          mix={on("click", redo)}
          aria-keyshortcuts={redoHint().ariaKeyshortcuts}
        >
          Redo
          <kbd aria-hidden="true" data-slot="kbd">
            {redoHint().text}
          </kbd>
        </button>
      </div>
      <form
        data-slot="row"
        mix={on("submit", (event) => {
          event.preventDefault()
          const form = event.currentTarget
          const task = String(new FormData(form).get("task")).trim()
          if (!task) {
            return
          }
          past.push(tasks)
          future.length = 0
          tasks = [...tasks, task]
          form.reset()
          handle.update()
        })}
      >
        <input name="task" aria-label="New task" placeholder="Add a task…" />
        <button type="submit">Add Task</button>
      </form>
      <ul data-slot="list" aria-label="Tasks">
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  )
}

export { Example }
