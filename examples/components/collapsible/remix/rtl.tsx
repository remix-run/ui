import { ChevronDown } from "lucide"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const details = [
  {
    label: "عنوان الشحن",
    value: "شارع الملك فهد، الرياض",
  },
  {
    label: "المنتجات",
    value: "قميص كتان × ٢",
  },
  {
    label: "التوصيل",
    value: "عادي، يصل في ٧ مارس",
  },
  {
    label: "الإجمالي",
    value: "٨٤٫٠٠ $",
  },
]
function Example(handle: Handle) {
  const collapsible = createCollapsible(handle)
  return () => (
    <div dir="rtl">
      <div mix={collapsible}>
        <div data-slot="row">
          <div data-slot="stack">
            <p>الطلب #4189</p>
            <p data-slot="hint">تم الطلب في ٣ مارس</p>
          </div>
          <span data-slot="row">تم الشحن</span>
        </div>
        <div>
          <button data-variant="ghost" mix={collapsible.trigger()}>
            تفاصيل الطلب
            <Icon icon={ChevronDown} />
          </button>
          <div mix={collapsible.panel()}>
            <dl>
              {details.map((detail) => (
                <div data-slot="row" key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
