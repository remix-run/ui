import type { Handle } from "remix/component"
import { definePrimitive } from "@ui-sdk/core"
import { bindPrimitive } from "@ui-sdk/remix/primitive"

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

const createMuteButton = bindPrimitive(muteButton)

function Example(handle: Handle) {
  const mute = createMuteButton(handle)
  return () => <button mix={mute}>Mute</button>
}

export { Example }
