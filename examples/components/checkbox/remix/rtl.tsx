import { Check } from "lucide"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const checkbox = createCheckbox(handle, { onChange: () => handle.update() })
  const checkbox1 = createCheckbox(handle, {
    defaultChecked: true,
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack" dir="rtl">
      <label data-slot="label">
        <button mix={checkbox.mix.root()}>
          {checkbox.indicator().present ? (
            <span mix={checkbox.mix.indicator()}>
              <Icon icon={Check} />
            </span>
          ) : null}
        </button>
        قبول الشروط والأحكام
      </label>
      <label data-slot="label">
        <button mix={checkbox1.mix.root()}>
          {checkbox1.indicator().present ? (
            <span mix={checkbox1.mix.indicator()}>
              <Icon icon={Check} />
            </span>
          ) : null}
        </button>
        تفعيل الإشعارات
      </label>
    </div>
  )
}

export { Example }
