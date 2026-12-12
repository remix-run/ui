import { on, type Handle } from "@remix-run/component"
import { useShortcut, useShortcutHint } from "@ui-sdk/remix/shortcuts"

function Example(handle: Handle) {
  let status = "Press N or the keys to save."
  function setStatus(next: string) {
    status = next
    handle.update()
  }
  const newNote = () => setStatus("Note created")
  const save = () => setStatus("Saved")

  useShortcut(handle, "n", newNote, { description: "New note" })
  useShortcut(handle, "mod+s", save, { description: "Save" })
  const saveHint = useShortcutHint(handle, "mod+s")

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
          aria-keyshortcuts={saveHint().ariaKeyshortcuts}
        >
          Save
          <kbd aria-hidden="true" data-slot="kbd">
            {saveHint().text}
          </kbd>
        </button>
      </div>
      <output data-slot="output">{status}</output>
    </div>
  )
}

export { Example }
