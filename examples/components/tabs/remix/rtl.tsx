import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "account",
  })
  return () => (
    <div dir="rtl">
      <div mix={tabs}>
        <div aria-label="الإعدادات" mix={tabs.list()}>
          <button mix={tabs.tab("account")}>الحساب</button>
          <button mix={tabs.tab("password")}>كلمة المرور</button>
          <button mix={tabs.tab("notifications")}>الإشعارات</button>
          <span mix={tabs.indicator()} />
        </div>
        <div mix={tabs.panel("account")}>
          عدّل اسمك وبريدك الإلكتروني وصورتك.
        </div>
        <div mix={tabs.panel("password")}>
          غيّر كلمة المرور وفعّل التحقق بخطوتين.
        </div>
        <div mix={tabs.panel("notifications")}>اختر ما نرسله إليك بالبريد.</div>
      </div>
    </div>
  )
}

export { Example }
