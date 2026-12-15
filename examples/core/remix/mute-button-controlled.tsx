import { type Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"
import { Icon } from "../../shared/remix/icon"
import { Volume2, VolumeOff } from "lucide"
import { createChange, definePrimitive } from "@ui-sdk/core"

const muteButton = definePrimitive({
  name: "mute-button",
  options: { muted: "boolean", onMutedChange: "callback" },
  controlled: ["muted"],
  state: (options: {
    muted?: boolean
    onMutedChange?: (muted: boolean) => void
  }) => ({
    muted: options.muted ?? false,
  }),
  sync: (options) =>
    options.muted === undefined ? {} : { muted: options.muted },
  api: (context) => {
    const change = createChange(context)

    return {
      toggle: (event?: Event) => {
        change("muted", !context.store.get().muted, { reason: "press", event })
      },
    }
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        type: "button",
        "aria-pressed": String(state.muted),
      }),
      press: ({ api }, event) => api.toggle(event),
    }),
  }),
})

const createMuteButton = bindPrimitive(muteButton)

function Example(handle: Handle) {
  let muted = false

  const mute = createMuteButton(handle, {
    muted,
    onMutedChange(next) {
      muted = next
      handle.update()
    },
  })
  return () => {
    mute.setOptions({ muted })
    return (
      <button mix={mute}>
        <Icon icon={muted ? VolumeOff : Volume2} />
        {muted ? "Unmute" : "Mute"}
      </button>
    )
  }
}

export { Example }
