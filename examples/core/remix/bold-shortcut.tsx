import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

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

const createBoldText = createPrimitiveFactory(boldText)

function Example(handle: Handle) {
  const editor = createBoldText(handle, { onChange: () => handle.update() })
  return () => (
    <div mix={editor.mix.root()}>
      <button mix={editor.mix.toggle()}>
        Bold <kbd mix={editor.mix.keys()} />
      </button>
      <textarea
        aria-label="Note"
        rows={2}
        defaultValue="Press the shortcut while typing."
        mix={editor.mix.text()}
      />
    </div>
  )
}

export { Example }
