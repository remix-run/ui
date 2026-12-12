import type { Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "account",
    onPresent: () => handle.update(),
  })
  return () => (
    <div dir="rtl">
      <div mix={tabs.mix.root()}>
        <div aria-label="الإعدادات" mix={tabs.mix.list()}>
          <button mix={tabs.mix.tab("account")}>الحساب</button>
          <button mix={tabs.mix.tab("password")}>كلمة المرور</button>
          <button mix={tabs.mix.tab("notifications")}>الإشعارات</button>
          <span mix={tabs.mix.indicator()} />
        </div>
        {tabs.panel("account").present && (
          <div mix={tabs.mix.panel("account")}>
            عدّل اسمك وبريدك الإلكتروني وصورتك.
          </div>
        )}
        {tabs.panel("password").present && (
          <div mix={tabs.mix.panel("password")}>
            غيّر كلمة المرور وفعّل التحقق بخطوتين.
          </div>
        )}
        {tabs.panel("notifications").present && (
          <div mix={tabs.mix.panel("notifications")}>
            اختر ما نرسله إليك بالبريد.
          </div>
        )}
      </div>
    </div>
  )
}

export { Example }
