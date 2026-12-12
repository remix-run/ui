import type { Handle } from "@remix-run/component"
import { createToggle } from "@ui-sdk/remix/toggle"
import { Bookmark } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const bookmark = createToggle(handle)
  return () => (
    <div dir="rtl">
      <button mix={bookmark.mix.root()}>
        <span data-variant="fill" mix={bookmark.mix.icon()}>
          <Icon icon={Bookmark} />
        </span>
        إشارة مرجعية
      </button>
    </div>
  )
}

export { Example }
