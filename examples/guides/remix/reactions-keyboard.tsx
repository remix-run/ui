import type { Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"
import { reactions } from "../reactions-keyboard"

const createReactions = createPrimitiveFactory(reactions)

function Example(handle: Handle) {
  const bar = createReactions(handle)
  return () => (
    <div mix={bar.mix.root()}>
      <button mix={bar.mix.reaction({ value: "thumbs-up" })}>👍</button>
      <button mix={bar.mix.reaction({ value: "heart" })}>❤️</button>
      <button mix={bar.mix.reaction({ value: "laugh" })}>😂</button>
      <button mix={bar.mix.reaction({ value: "celebrate" })}>🎉</button>
    </div>
  )
}

export { Example }
