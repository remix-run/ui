import { type Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"

import { createUndoStack, definePrimitive, matchesShortcut } from "@ui-sdk/core"

type NotesState = { text: string; canUndo: boolean; canRedo: boolean }

const notes = definePrimitive({
  name: "notes",
  state: (): NotesState => ({ text: "", canUndo: false, canRedo: false }),
  api: (context) => {
    const { store } = context
    const stack = createUndoStack("", { limit: 10, groupDelay: 800 })
    const show = (text: string | undefined) => {
      if (text !== undefined) {
        store.set({ text })
      }
      store.set({ canUndo: stack.canUndo(), canRedo: stack.canRedo() })
    }
    return {
      type(text: string) {
        stack.record(text, { group: "typing" })
        show(text)
      },
      key(event: KeyboardEvent) {
        if (matchesShortcut(event, "mod+shift+z")) {
          show(stack.redo())
        } else if (matchesShortcut(event, "mod+z")) {
          show(stack.undo())
        } else {
          return
        }
        event.preventDefault()
      },
      seal: () => stack.seal(),
      undo: () => show(stack.undo()),
      redo: () => show(stack.redo()),
      fix() {
        stack.map((text) => text.replaceAll("teh", "the"))
        show(store.get().text.replaceAll("teh", "the"))
      },
      clear() {
        stack.reset("")
        show("")
      },
    }
  },
  slots: (slot) => ({
    input: slot({
      attrs: (state) => ({ value: state.text }),
      on: {
        input: (event, { api }) =>
          api.type((event.target as HTMLTextAreaElement).value),
        keydown: (event, { api }) => api.key(event),
        pointerup: (_event, { api }) => api.seal(),
      },
    }),
    undo: slot({
      attrs: (state) => ({
        type: "button",
        disabled: state.canUndo ? undefined : "",
      }),
      press: ({ api }) => api.undo(),
    }),
    redo: slot({
      attrs: (state) => ({
        type: "button",
        disabled: state.canRedo ? undefined : "",
      }),
      press: ({ api }) => api.redo(),
    }),
    fix: slot({
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.fix(),
    }),
    clear: slot({
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.clear(),
    }),
  }),
})

const createNotes = bindPrimitive(notes)

function Example(handle: Handle) {
  const editor = createNotes(handle)
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button mix={editor.undo()}>Undo</button>
        <button mix={editor.redo()}>Redo</button>
        <button mix={editor.fix()}>Fix “teh”</button>
        <button mix={editor.clear()}>Clear</button>
      </div>
      <textarea
        aria-label="Notes"
        rows={3}
        placeholder="Type a few words, pause, and type more. Try “teh”."
        mix={editor.input()}
      />
    </div>
  )
}

export { Example }
