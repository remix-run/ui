import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const dialog = createAlertDialog(handle)
  return () => (
    <div dir="rtl">
      <button mix={dialog.trigger()}>حذف الحساب</button>
      <div mix={dialog.backdrop()} />
      <div mix={dialog.content()}>
        <div data-slot="stack">
          <h2 mix={dialog.title()}>هل أنت متأكد تمامًا؟</h2>
          <p mix={dialog.description()}>
            لا يمكن التراجع عن هذا الإجراء. سيؤدي إلى حذف حسابك نهائيًا.
          </p>
        </div>
        <div data-slot="row">
          <button mix={dialog.close()}>إلغاء</button>
          <button data-variant="solid" mix={dialog.close({ value: "confirm" })}>
            متابعة
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
