import { X } from "lucide"
import { createField } from "@ui-sdk/remix/field"
import { createInput, createInputGroup } from "@ui-sdk/remix/input"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const field = createField(handle, { name: "name" })
  const input = createInput(handle, { onChange: () => handle.update() })
  const inputGroup = createInputGroup(handle, {
    onChange: () => handle.update(),
  })
  const input1 = createInput(handle, {
    defaultValue: "حسن",
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack" dir="rtl">
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>الاسم الكامل</label>
        <input
          placeholder="ليلى حسن"
          mix={[field.mix.control(), input.mix.root()]}
        />
        <p mix={field.mix.description()}>كما يظهر في ملفك الشخصي.</p>
      </div>
      <div mix={inputGroup.mix.group()}>
        <input type="search" aria-label="بحث" mix={input1.mix.root()} />
        {inputGroup.clear().present ? (
          <button aria-label="مسح البحث" mix={inputGroup.mix.clear()}>
            <Icon icon={X} />
          </button>
        ) : null}
      </div>
    </div>
  )
}

export { Example }
