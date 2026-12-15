import type { Handle } from "remix/component"
import { createToggle } from "@ui-sdk/remix/toggle"
import { Bookmark } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const bookmark = createToggle(handle)
  return () => (
    <div dir="rtl">
      <button mix={bookmark}>
        <span data-variant="fill" mix={bookmark.icon()}>
          <Icon icon={Bookmark} />
        </span>
        إشارة مرجعية
      </button>
    </div>
  )
}

export { Example }
