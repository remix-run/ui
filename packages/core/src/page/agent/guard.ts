import type { ChangeSource } from "../../foundation/kernel/details"
import type { AgentStep, createAgent } from "./agent"

// Keying the original act method preserves the guard through object spreads and reactive proxies.
const guardedActions = new WeakMap<
  object,
  (
    steps: AgentStep[],
    guard: () => boolean,
    source: ChangeSource
  ) => ReturnType<ReturnType<typeof createAgent>["act"]>
>()

// The bridge opening a closed tab or section to look behind it, which it closes again after.
let looking = false
const withLook = <T>(run: () => T) => {
  const outer = looking
  looking = true
  try {
    return run()
  } finally {
    looking = outer
  }
}
const isLooking = () => looking

export { guardedActions, isLooking, withLook }
