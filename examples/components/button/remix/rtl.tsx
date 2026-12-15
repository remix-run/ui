import type { Handle } from "remix/component"
import { ChevronRight } from "lucide"
import { createButton } from "@ui-sdk/remix/button"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const primary = createButton(handle)
  const cancel = createButton(handle)
  return () => (
    <div data-slot="row" dir="rtl">
      <button mix={primary}>
        متابعة
        <Icon icon={ChevronRight} />
      </button>
      <button mix={cancel}>إلغاء</button>
    </div>
  )
}

export { Example }
