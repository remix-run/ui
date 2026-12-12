import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { definePrimitive } from "@ui-sdk/core"

type MuteButtonState = { muted: boolean }

const muteButton = definePrimitive({
  name: "mute-button",
  state: (): MuteButtonState => ({ muted: false }),
  api: (context) => ({
    toggle: () => context.store.set({ muted: !context.store.get().muted }),
  }),
  slots: (slot) => ({
    root: slot<object, { muted: boolean }>({
      state: (state) => ({ muted: state.muted }),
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
  const mute = createMuteButton(handle, { onChange: () => handle.update() })
  return () => (
    <button mix={mute.mix.root()}>
      {mute.state.muted ? "Unmute" : "Mute"}
    </button>
  )
}

export { Example }
