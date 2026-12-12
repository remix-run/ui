import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
    onChange: () => handle.update(),
  })
  return () => (
    <div dir="rtl">
      <div mix={accordion.mix.root()}>
        {items.map((item) => (
          <div key={item.value} mix={accordion.mix.item({ value: item.value })}>
            <h3 mix={accordion.mix.header({ value: item.value })}>
              <button mix={accordion.mix.trigger({ value: item.value })}>
                {item.label}
                <Icon icon={ChevronDown} />
              </button>
            </h3>
            {accordion.panel({ value: item.value }).present ? (
              <div mix={accordion.mix.panel({ value: item.value })}>
                {item.content}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}

export { Example }
