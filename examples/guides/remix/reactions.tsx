import type { Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"
import { reactions } from "../reactions"

const createReactions = createPrimitiveFactory(reactions)

function Example(handle: Handle) {
  const bar = createReactions(handle)
  return () => (
    <div aria-label="Reactions" mix={bar.mix.root()}>
      <button
        aria-label="Thumbs up"
        mix={bar.mix.reaction({ value: "thumbs-up" })}
      >
        👍
      </button>
      <button aria-label="Heart" mix={bar.mix.reaction({ value: "heart" })}>
        ❤️
      </button>
      <button aria-label="Laugh" mix={bar.mix.reaction({ value: "laugh" })}>
        😂
      </button>
      <button
        aria-label="Celebrate"
        mix={bar.mix.reaction({ value: "celebrate" })}
      >
        🎉
      </button>
    </div>
  )
}

export { Example }
