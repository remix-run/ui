import { on, type Handle } from "remix/component"
import { shortcuts, createShortcut } from "@ui-sdk/remix/shortcuts"
import { Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX } from "lucide"
import { Icon } from "../../shared/remix/icon"
const length = 42 * 60 + 10

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`

function Example(handle: Handle) {
  let playing = false
  let muted = false
  let time = 754
  let timer: ReturnType<typeof setInterval> | undefined
  handle.signal.addEventListener("abort", () => clearInterval(timer))
  function seek(by: number) {
    time = Math.min(Math.max(time + by, 0), length)
    if (time === length) {
      playing = false
      clearInterval(timer)
    }
    handle.update()
  }
  function toggle() {
    playing = !playing
    if (playing) {
      if (time === length) {
        time = 0
      }
      timer = setInterval(() => seek(1), 1000)
    } else {
      clearInterval(timer)
    }
    handle.update()
  }
  function mute() {
    muted = !muted
    handle.update()
  }
  createShortcut(handle, "k", toggle, {
    scope: "player",
    description: "Play or pause",
  })
  createShortcut(handle, "j", () => seek(-10), {
    scope: "player",
    repeat: true,
    description: "Back 10 seconds",
  })
  createShortcut(handle, "l", () => seek(10), {
    scope: "player",
    repeat: true,
    description: "Forward 10 seconds",
  })
  createShortcut(handle, "m", mute, { scope: "player", description: "Mute" })

  handle.signal.addEventListener("abort", () =>
    shortcuts.setScope("player", false)
  )

  return () => (
    <div
      role="group"
      aria-label="Player"
      tabindex={0}
      data-slot="player"
      mix={[
        on("focusin", () => shortcuts.setScope("player", true)),
        on("focusout", () => shortcuts.setScope("player", false)),
      ]}
    >
      <strong>Shipping on Fridays</strong>
      <span data-slot="hint">The Changelog Hour, episode 12</span>
      <progress aria-label="Position" value={time} max={length} />
      <div data-slot="row">
        <button
          type="button"
          data-size="sm"
          aria-label="Back 10 seconds"
          aria-keyshortcuts="J"
          mix={on("click", () => seek(-10))}
        >
          <Icon icon={RotateCcw} />
        </button>
        <button
          type="button"
          data-size="sm"
          aria-label={playing ? "Pause" : "Play"}
          aria-keyshortcuts="K"
          mix={on("click", toggle)}
        >
          {playing ? <Icon icon={Pause} /> : <Icon icon={Play} />}
        </button>
        <button
          type="button"
          data-size="sm"
          aria-label="Forward 10 seconds"
          aria-keyshortcuts="L"
          mix={on("click", () => seek(10))}
        >
          <Icon icon={RotateCw} />
        </button>
        <button
          type="button"
          data-size="sm"
          aria-label={muted ? "Unmute" : "Mute"}
          aria-keyshortcuts="M"
          mix={on("click", mute)}
        >
          {muted ? <Icon icon={VolumeX} /> : <Icon icon={Volume2} />}
        </button>
        <span data-slot="output">
          {clock(time)} / {clock(length)}
        </span>
      </div>
    </div>
  )
}

export { Example }
