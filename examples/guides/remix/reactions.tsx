import type { Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"
import { reactions } from "../reactions"

const createReactions = bindPrimitive(reactions)

function Example(handle: Handle) {
  const bar = createReactions(handle)
  return () => (
    <div aria-label="Reactions" mix={bar}>
      <button aria-label="Thumbs up" mix={bar.reaction({ value: "thumbs-up" })}>
        👍
      </button>
      <button aria-label="Heart" mix={bar.reaction({ value: "heart" })}>
        ❤️
      </button>
      <button aria-label="Laugh" mix={bar.reaction({ value: "laugh" })}>
        😂
      </button>
      <button aria-label="Celebrate" mix={bar.reaction({ value: "celebrate" })}>
        🎉
      </button>
    </div>
  )
}

export { Example }
