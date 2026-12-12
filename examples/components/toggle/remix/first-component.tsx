import type { Handle } from "@remix-run/component"
import { createToggle } from "@ui-sdk/remix/toggle"

function Example(handle: Handle) {
  const bookmark = createToggle(handle)
  return () => (
    <button data-variant="outline" mix={bookmark.mix.root()}>
      Bookmark
    </button>
  )
}

export { Example }
