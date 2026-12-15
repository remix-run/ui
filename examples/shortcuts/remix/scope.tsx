import { on, type Handle } from "remix/component"
import { shortcuts, createShortcut } from "@ui-sdk/remix/shortcuts"

function Example(handle: Handle) {
  let text = ""
  let status = "Focus the note to turn on its shortcuts."
  function setStatus(next: string) {
    status = next
    handle.update()
  }
  createShortcut(
    handle,
    "mod+enter",
    () => setStatus(`Characters saved: ${text.trim().length}`),
    {
      scope: "note",
      when: () => text.trim() !== "",
      description: "Save the note",
    }
  )
  createShortcut(
    handle,
    "escape",
    () => {
      text = ""
      setStatus("Cleared")
    },
    { scope: "note", allowInInput: true, description: "Clear the note" }
  )

  handle.signal.addEventListener("abort", () =>
    shortcuts.setScope("note", false)
  )

  return () => (
    <div data-slot="stack">
      <textarea
        aria-label="Note"
        placeholder="Write a note…"
        value={text}
        mix={[
          on("input", (e) => {
            text = e.currentTarget.value
            handle.update()
          }),
          on("focus", () => shortcuts.setScope("note", true)),
          on("blur", () => shortcuts.setScope("note", false)),
        ]}
      />
      <output data-slot="output">{status}</output>
    </div>
  )
}

export { Example }
