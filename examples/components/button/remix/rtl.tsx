import { ChevronRight } from "lucide"
import { button } from "@ui-sdk/remix/button"
import { Icon } from "../../../shared/remix/icon"

function Example() {
  return () => (
    <div data-slot="row" dir="rtl">
      <button mix={button()}>
        متابعة
        <Icon icon={ChevronRight} />
      </button>
      <button mix={button()}>إلغاء</button>
    </div>
  )
}

export { Example }
