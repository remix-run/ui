import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const items = [
  {
    value: "shipping",
    label: "ما هي خيارات الشحن؟",
    content: "نقدم الشحن العادي والسريع والشحن في اليوم التالي.",
  },
  {
    value: "returns",
    label: "ما هي سياسة الإرجاع؟",
    content: "يمكنك إرجاع أي منتج غير مستخدم خلال ٣٠ يومًا.",
  },
  {
    value: "support",
    label: "كيف أتواصل مع الدعم؟",
    content: "راسلنا عبر البريد أو الدردشة، ونرد خلال ٢٤ ساعة.",
  },
]
function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    defaultValue: ["shipping"],
  })
  return () => (
    <div dir="rtl">
      <div mix={accordion}>
        {items.map((item) => {
          const section = accordion.item({ value: item.value })
          return (
            <div key={item.value} mix={section}>
              <h3 mix={section.header()}>
                <button mix={section.trigger()}>
                  {item.label}
                  <Icon icon={ChevronDown} />
                </button>
              </h3>
              <div mix={section.panel()}>{item.content}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { Example }
