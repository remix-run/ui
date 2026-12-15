import { type Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"

import { definePrimitive, isFocusFromKeyboard, sourceOf } from "@ui-sdk/core"
import { getLog } from "../../shared/remix/log"

type SaveBarOptions = {
  onSave?: (source: string) => void
}

type SaveBarState = { hint: boolean }

const saveBar = definePrimitive({
  name: "save-bar",
  options: { onSave: "callback" },
  state: (_options: SaveBarOptions): SaveBarState => ({ hint: false }),
  api: (context) => ({
    save: (event?: Event) => context.options().onSave?.(sourceOf(event)),
    focus: () => context.store.set({ hint: isFocusFromKeyboard() }),
    blur: () => context.store.set({ hint: false }),
  }),
  slots: (slot) => ({
    save: slot({
      attrs: () => ({ type: "button" }),
      press: ({ api }, event) => api.save(event),
      on: {
        focus: (_event, { api }) => api.focus(),
        blur: (_event, { api }) => api.blur(),
      },
    }),
    hint: slot({ present: (state) => state.hint }),
  }),
})

const createSaveBar = bindPrimitive(saveBar)

function Example(handle: Handle) {
  const log = getLog(handle)
  const save = createSaveBar(handle, {
    onSave: (source) => log(`Saved with ${source}`),
  })
  return () => (
    <div data-slot="row">
      <button data-variant="solid" mix={save.save()}>
        Save
      </button>
      <span mix={save.hint()}>Enter or Space saves</span>
    </div>
  )
}

export { Example }
