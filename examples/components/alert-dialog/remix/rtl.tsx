import { createAlertDialog } from "@ui-sdk/remix/alert-dialog"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const alertDialog = createAlertDialog(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <div dir="rtl">
      <button mix={alertDialog.mix.trigger()}>حذف الحساب</button>
      {alertDialog.backdrop().present ? (
        <div mix={alertDialog.mix.backdrop()} />
      ) : null}
      {alertDialog.content().present ? (
        <div mix={alertDialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={alertDialog.mix.title()}>هل أنت متأكد تمامًا؟</h2>
            <p mix={alertDialog.mix.description()}>
              لا يمكن التراجع عن هذا الإجراء. سيؤدي إلى حذف حسابك نهائيًا.
            </p>
          </div>
          <div data-slot="row">
            <button mix={alertDialog.mix.close()}>إلغاء</button>
            <button
              data-variant="solid"
              mix={alertDialog.mix.close({ value: "confirm" })}
            >
              متابعة
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
