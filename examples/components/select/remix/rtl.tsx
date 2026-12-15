import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const languages = [
  { value: "ar", label: "العربية" },
  { value: "en", label: "الإنجليزية" },
  { value: "fr", label: "الفرنسية" },
  { value: "es", label: "الإسبانية" },
  { value: "de", label: "الألمانية" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: languages,
    placeholder: "اختر لغة",
  })

  return () => {
    const value = select.value()
    return (
      <div dir="rtl">
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>اللغة</label>
            <button mix={select.trigger()}>
              <span mix={value}>{value.state.label || "اختر لغة"}</span>
              <Icon icon={ChevronDown} />
            </button>
            <div mix={select.content()}>
              {languages.map((item) => {
                const option = select.item({
                  value: item.value,
                  label: item.label,
                })
                return (
                  <div key={item.value} mix={option}>
                    {item.label}
                    <span mix={option.indicator()}>
                      <Icon icon={Check} />
                    </span>
                  </div>
                )
              })}
            </div>
          </field.Context>
        </div>
      </div>
    )
  }
}

export { Example }
