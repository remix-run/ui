import { separator } from "@ui-sdk/remix/separator"

function Example() {
  return () => (
    <div data-slot="stack" dir="rtl">
      <div data-slot="stack">
        <h3>الحساب</h3>
        <p data-slot="hint">إدارة ملفك الشخصي وتفضيلاتك.</p>
      </div>
      <div mix={separator()} />
      <div data-slot="row">
        <span>الملف الشخصي</span>
        <div mix={separator({ orientation: "vertical" })} />
        <span>الفوترة</span>
        <div mix={separator({ orientation: "vertical" })} />
        <span>الإعدادات</span>
      </div>
    </div>
  )
}

export { Example }
