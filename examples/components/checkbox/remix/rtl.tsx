import { Check } from "lucide"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const terms = createCheckbox(handle)
  const notifications = createCheckbox(handle, {
    defaultChecked: true,
  })
  return () => (
    <div data-slot="stack" dir="rtl">
      <label data-slot="label">
        <button mix={terms}>
          <span mix={terms.indicator()}>
            <Icon icon={Check} />
          </span>
        </button>
        قبول الشروط والأحكام
      </label>
      <label data-slot="label">
        <button mix={notifications}>
          <span mix={notifications.indicator()}>
            <Icon icon={Check} />
          </span>
        </button>
        تفعيل الإشعارات
      </label>
    </div>
  )
}

export { Example }
