import { on, type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import {
  createChange,
  createController,
  definePrimitive,
  type ChangeDetails,
} from "@ui-sdk/core"

function createCountdownController() {
  return createController<{
    start: (seconds: number) => void
    stop: () => void
    left: () => number
  }>()
}

type CountdownOptions = {
  controller?: ReturnType<typeof createCountdownController>
  onLeftChange?: (
    left: number,
    details: ChangeDetails<"imperative" | "timeout">
  ) => void
}

type CountdownState = { left: number }

const countdown = definePrimitive({
  name: "countdown",
  options: { controller: "value", onLeftChange: "callback" },
  state: (_options: CountdownOptions): CountdownState => ({ left: 0 }),
  api: (context) => {
    const change = createChange(context)
    let timer: ReturnType<typeof setInterval> | undefined
    context.onDestroy(() => clearInterval(timer))
    return {
      start(seconds: number) {
        clearInterval(timer)
        change("left", seconds, { reason: "imperative" })
        timer = setInterval(() => {
          const left = context.store.get().left - 1
          change("left", left, { reason: "timeout" })
          if (left <= 0) {
            clearInterval(timer)
          }
        }, 1000)
      },
      stop() {
        clearInterval(timer)
        change("left", 0, { reason: "imperative" })
      },
      left: () => context.store.get().left,
    }
  },
  slots: (slot) => ({
    root: slot<object, CountdownState>({
      state: (state) => ({ left: state.left }),
      attrs: () => ({ role: "timer" }),
    }),
  }),
})

const createCountdown = createPrimitiveFactory(countdown)

function Example(handle: Handle) {
  const controller = createCountdownController()
  const timer = createCountdown(handle, {
    controller,
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" mix={on("click", () => controller.start(30))}>
          Start 30 Seconds
        </button>
        <button type="button" mix={on("click", () => controller.stop())}>
          Stop
        </button>
      </div>
      <div aria-label="Tea" mix={timer.mix.root()}>
        0:{String(timer.state.left).padStart(2, "0")}
      </div>
    </div>
  )
}

export { Example }
