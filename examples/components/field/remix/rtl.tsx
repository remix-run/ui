import { Check } from "lucide"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const nameField = createField(handle)
  const nameInput = createInput(handle)
  const numberField = createField(handle)
  const numberInput = createInput(handle)
  const saveField = createField(handle)
  const checkbox = createCheckbox(handle, {
    name: "save-card",
    defaultChecked: true,
  })
  return () => (
    <div data-slot="stack" dir="rtl">
      <div mix={nameField}>
        <nameField.Context>
          <label mix={nameField.label()}>الاسم على البطاقة</label>
          <input
            name="card-name"
            autoComplete="cc-name"
            placeholder="ليلى حسن"
            mix={nameInput}
          />
        </nameField.Context>
      </div>
      <div mix={numberField}>
        <numberField.Context>
          <label mix={numberField.label()}>رقم البطاقة</label>
          <input
            name="card-number"
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="1234 5678 9012 3456"
            mix={numberInput}
          />
          <p mix={numberField.description()}>أدخل الرقم المكون من 16 خانة.</p>
        </numberField.Context>
      </div>
      <div mix={saveField}>
        <saveField.Context>
          <button mix={checkbox}>
            <span mix={checkbox.indicator()}>
              <Icon icon={Check} />
            </span>
          </button>
          <label mix={saveField.label()}>احفظ البطاقة للمدفوعات القادمة</label>
        </saveField.Context>
      </div>
    </div>
  )
}

export { Example }
