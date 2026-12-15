import type { Handle } from "remix/component"
import { createSeparator } from "@ui-sdk/remix/separator"

function Example(handle: Handle) {
  const horizontal = createSeparator(handle)
  const first = createSeparator(handle, { orientation: "vertical" })
  const second = createSeparator(handle, { orientation: "vertical" })
  return () => (
    <div data-slot="stack" dir="rtl">
      <div data-slot="stack">
        <h3>الحساب</h3>
        <p data-slot="hint">إدارة ملفك الشخصي وتفضيلاتك.</p>
      </div>
      <div mix={horizontal} />
      <div data-slot="row">
        <span>الملف الشخصي</span>
        <div mix={first} />
        <span>الفوترة</span>
        <div mix={second} />
        <span>الإعدادات</span>
      </div>
    </div>
  )
}

export { Example }
