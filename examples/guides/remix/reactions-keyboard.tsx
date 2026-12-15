import type { Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"
import { reactions } from "../reactions-keyboard"

const createReactions = bindPrimitive(reactions)

function Example(handle: Handle) {
  const bar = createReactions(handle)
  return () => (
    <div mix={bar}>
      <button mix={bar.reaction({ value: "thumbs-up" })}>👍</button>
      <button mix={bar.reaction({ value: "heart" })}>❤️</button>
      <button mix={bar.reaction({ value: "laugh" })}>😂</button>
      <button mix={bar.reaction({ value: "celebrate" })}>🎉</button>
    </div>
  )
}

export { Example }
