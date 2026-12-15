import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const cities = [
  { value: "cairo", label: "القاهرة" },
  { value: "dubai", label: "دبي" },
  { value: "riyadh", label: "الرياض" },
  { value: "beirut", label: "بيروت" },
  { value: "amman", label: "عمّان" },
  { value: "rabat", label: "الرباط" },
]
function Example(handle: Handle) {
  const combobox = createCombobox(handle)
  return () => (
    <div dir="rtl">
      <div data-slot="stack">
        <label mix={combobox.label()}>المدينة</label>
        <div data-slot="row">
          <input placeholder="ابحث عن مدينة…" mix={combobox.input()} />
          <button aria-label="عرض المدن" mix={combobox.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      <div mix={combobox.content()}>
        <div mix={combobox.empty()}>لا توجد نتائج.</div>
        <div mix={combobox.list()}>
          {cities.map((city) => {
            const option = combobox.item({
              value: city.value,
              label: city.label,
            })
            return (
              <div key={city.value} mix={option}>
                {city.label}
                <span mix={option.indicator()}>
                  <Icon icon={Check} />
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export { Example }
