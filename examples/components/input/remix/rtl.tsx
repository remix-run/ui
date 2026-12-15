import { X } from "lucide"
import { createField } from "@ui-sdk/remix/field"
import { createInput, createInputGroup } from "@ui-sdk/remix/input"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const field = createField(handle, { name: "name" })
  const nameInput = createInput(handle)
  const group = createInputGroup(handle)
  const searchInput = createInput(handle, {
    defaultValue: "حسن",
  })
  return () => (
    <div data-slot="stack" dir="rtl">
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>الاسم الكامل</label>
          <input placeholder="ليلى حسن" mix={nameInput} />
          <p mix={field.description()}>كما يظهر في ملفك الشخصي.</p>
        </field.Context>
      </div>
      <div mix={group.group()}>
        <input type="search" aria-label="بحث" mix={searchInput} />
        <button aria-label="مسح البحث" mix={group.clear()}>
          <Icon icon={X} />
        </button>
      </div>
    </div>
  )
}

export { Example }
