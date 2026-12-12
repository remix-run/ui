import { Check } from "lucide"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const input = createInput(handle, { onChange: () => handle.update() })
  const field1 = createField(handle)
  const input2 = createInput(handle, { onChange: () => handle.update() })
  const field3 = createField(handle)
  const checkbox = createCheckbox(handle, {
    name: "save-card",
    defaultChecked: true,
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack" dir="rtl">
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>الاسم على البطاقة</label>
        <input
          name="card-name"
          autoComplete="cc-name"
          placeholder="ليلى حسن"
          mix={[field.mix.control(), input.mix.root()]}
        />
      </div>
      <div mix={field1.mix.root()}>
        <label mix={field1.mix.label()}>رقم البطاقة</label>
        <input
          name="card-number"
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder="1234 5678 9012 3456"
          mix={[field1.mix.control(), input2.mix.root()]}
        />
        <p mix={field1.mix.description()}>أدخل الرقم المكون من 16 خانة.</p>
      </div>
      <div mix={field3.mix.root()}>
        <button mix={[field3.mix.control(), checkbox.mix.root()]}>
          {checkbox.indicator().present ? (
            <span mix={checkbox.mix.indicator()}>
              <Icon icon={Check} />
            </span>
          ) : null}
        </button>
        <label mix={field3.mix.label()}>احفظ البطاقة للمدفوعات القادمة</label>
      </div>
    </div>
  )
}

export { Example }
