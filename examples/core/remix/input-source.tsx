import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { definePrimitive, isFocusFromKeyboard, sourceOf } from "@ui-sdk/core"
import { useLog } from "../../shared/remix/log"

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

const createSaveBar = createPrimitiveFactory(saveBar)

function Example(handle: Handle) {
  const log = useLog(handle)
  const save = createSaveBar(handle, {
    onSave: (source) => log(`Saved with ${source}`),
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="row">
      <button data-variant="solid" mix={save.mix.save()}>
        Save
      </button>
      <span mix={save.mix.hint()}>Enter or Space saves</span>
    </div>
  )
}

export { Example }
