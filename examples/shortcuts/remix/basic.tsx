import { on, type Handle } from "remix/component"
import { createShortcut, createShortcutHint } from "@ui-sdk/remix/shortcuts"

function Example(handle: Handle) {
  let status = "Press N or the keys to save."
  function setStatus(next: string) {
    status = next
    handle.update()
  }
  const newNote = () => setStatus("Note created")
  const save = () => setStatus("Saved")

  createShortcut(handle, "n", newNote, { description: "New note" })
  createShortcut(handle, "mod+s", save, { description: "Save" })
  const saveHint = createShortcutHint(handle, "mod+s")

  return () => (
    <div data-slot="stack">
      <div data-slot="row">
        <button type="button" mix={on("click", newNote)} aria-keyshortcuts="N">
          New note
          <kbd aria-hidden="true" data-slot="kbd">
            N
          </kbd>
        </button>
        <button
          type="button"
          mix={on("click", save)}
          aria-keyshortcuts={saveHint.state.ariaKeyshortcuts}
        >
          Save
          <kbd aria-hidden="true" data-slot="kbd">
            {saveHint.state.text}
          </kbd>
        </button>
      </div>
      <output data-slot="output">{status}</output>
    </div>
  )
}

export { Example }
