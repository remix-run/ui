import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const cities = [
  { value: "cairo", label: "القاهرة" },
  { value: "dubai", label: "دبي" },
  { value: "riyadh", label: "الرياض" },
  { value: "beirut", label: "بيروت" },
  { value: "amman", label: "عمّان" },
  { value: "rabat", label: "الرباط" },
]
function Example(handle: Handle) {
  const combobox = createCombobox(handle, { onChange: () => handle.update() })
  return () => (
    <div dir="rtl">
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>المدينة</label>
        <div data-slot="row">
          <input placeholder="ابحث عن مدينة…" mix={combobox.mix.input()} />
          <button aria-label="عرض المدن" mix={combobox.mix.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      {combobox.content().present ? (
        <div mix={combobox.mix.content()}>
          <div mix={combobox.mix.empty()}>لا توجد نتائج.</div>
          <div mix={combobox.mix.list()}>
            {cities.map((city) => (
              <div
                key={city.value}
                mix={combobox.mix.item({
                  value: city.value,
                  label: city.label,
                })}
              >
                {city.label}
                {combobox.itemIndicator({
                  item: combobox.api.internal.keyOf(city.value),
                }).present ? (
                  <span
                    mix={combobox.mix.itemIndicator({
                      item: combobox.api.internal.keyOf(city.value),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
