import { createDialog } from "@ui-sdk/remix/dialog"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const dialog = createDialog(handle)
  return () => (
    <div dir="rtl">
      <button mix={dialog.trigger()}>تعديل الملف الشخصي</button>
      <div mix={dialog.backdrop()} />
      <div mix={dialog.content()}>
        <div data-slot="stack">
          <h2 mix={dialog.title()}>تعديل الملف الشخصي</h2>
          <p mix={dialog.description()}>أجرِ التغييرات على ملفك الشخصي هنا.</p>
        </div>
        <label data-slot="label">
          الاسم
          <input defaultValue="بيدرو دوارتي" />
        </label>
        <div data-slot="row">
          <button mix={dialog.close()}>إلغاء</button>
          <button data-variant="solid" mix={dialog.close({ value: "save" })}>
            حفظ
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
