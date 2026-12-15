import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { name: "feedback" })
  const feedback = createTextarea(handle, { autoResize: true })
  return () => (
    <div dir="rtl" mix={field}>
      <field.Context>
        <label mix={field.label()}>ملاحظاتك</label>
        <textarea name="feedback" placeholder="أخبرنا برأيك…" mix={feedback} />
        <p mix={field.description()}>نقرأ كل رسالة.</p>
      </field.Context>
    </div>
  )
}

export { Example }
