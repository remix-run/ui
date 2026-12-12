import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })

  return () => (
    <div dir="rtl">
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>اللغة</label>
        <button mix={[field.mix.control(), select.mix.trigger()]}>
          <span mix={select.mix.value()}>
            {select.value.label || "اختر لغة"}
          </span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content.present && (
          <div mix={select.mix.content()}>
            {languages.map((item) => (
              <div
                key={item.value}
                mix={select.mix.item({ value: item.value, label: item.label })}
              >
                {item.label}
                {select.itemIndicator({
                  id: item.value,
                  item: item.value,
                }).present && (
                  <span
                    mix={select.mix.itemIndicator({
                      id: item.value,
                      item: item.value,
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export { Example }
