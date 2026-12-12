import type { Handle } from "@remix-run/component"
import { definePrimitive } from "@ui-sdk/core"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

const muteButton = definePrimitive({
  name: "mute-button",
  state: () => ({ muted: false }),
  api: (context) => ({
    toggle: () => context.store.set({ muted: !context.store.get().muted }),
  }),
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        type: "button",
        "aria-pressed": String(state.muted),
      }),
      press: ({ api }) => api.toggle(),
    }),
  }),
})

const createMuteButton = createPrimitiveFactory(muteButton)

function Example(handle: Handle) {
  const mute = createMuteButton(handle)
  return () => <button mix={mute.mix.root()}>Mute</button>
}

export { Example }
