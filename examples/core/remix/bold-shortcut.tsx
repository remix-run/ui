import { type Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"

import {
  ariaKeyshortcuts,
  definePrimitive,
  formatShortcut,
  matchesShortcut,
} from "@ui-sdk/core"

type BoldState = { bold: boolean }

const shortcut = "mod+b"

const boldText = definePrimitive({
  name: "bold-text",
  state: (): BoldState => ({ bold: false }),
  api: (context) => ({
    toggle: () => context.store.set({ bold: !context.store.get().bold }),
  }),
  slots: (slot) => ({
    root: slot({
      on: {
        keydown: (event, { api }) => {
          if (!matchesShortcut(event, shortcut)) {
            return
          }
          event.preventDefault()
          api.toggle()
        },
      },
    }),
    toggle: slot({
      attrs: (state) => ({
        type: "button",
        "aria-pressed": String(state.bold),
      }),
      press: ({ api }) => api.toggle(),
      bind: (el) =>
        el.setAttribute("aria-keyshortcuts", ariaKeyshortcuts(shortcut)),
    }),
    keys: slot({
      attrs: () => ({ "aria-hidden": "true" }),
      bind: (el) => {
        el.textContent = formatShortcut(shortcut)
      },
    }),
    text: slot<object, BoldState>({ state: (state) => ({ bold: state.bold }) }),
  }),
})

const createBoldText = bindPrimitive(boldText)

function Example(handle: Handle) {
  const editor = createBoldText(handle)
  return () => (
    <div mix={editor}>
      <button mix={editor.toggle()}>
        Bold <kbd mix={editor.keys()} />
      </button>
      <textarea
        aria-label="Note"
        rows={2}
        defaultValue="Press the shortcut while typing."
        mix={editor.text()}
      />
    </div>
  )
}

export { Example }
