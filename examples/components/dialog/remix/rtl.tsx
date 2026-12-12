import { createDialog } from "@ui-sdk/remix/dialog"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const dialog = createDialog(handle, { onChange: () => handle.update() })
  return () => (
    <div dir="rtl">
      <button mix={dialog.mix.trigger()}>تعديل الملف الشخصي</button>
      {dialog.backdrop().present ? <div mix={dialog.mix.backdrop()} /> : null}
      {dialog.content().present ? (
        <div mix={dialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.mix.title()}>تعديل الملف الشخصي</h2>
            <p mix={dialog.mix.description()}>
              أجرِ التغييرات على ملفك الشخصي هنا.
            </p>
          </div>
          <label data-slot="label">
            الاسم
            <input defaultValue="بيدرو دوارتي" />
          </label>
          <div data-slot="row">
            <button mix={dialog.mix.close()}>إلغاء</button>
            <button
              data-variant="solid"
              mix={dialog.mix.close({ value: "save" })}
            >
              حفظ
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
