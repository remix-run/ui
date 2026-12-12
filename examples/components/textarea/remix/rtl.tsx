import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { textarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { name: "feedback" })
  return () => (
    <div dir="rtl" mix={field.mix.root()}>
      <label mix={field.mix.label()}>ملاحظاتك</label>
      <textarea
        name="feedback"
        placeholder="أخبرنا برأيك…"
        mix={[field.mix.control(), textarea({ autoResize: true })]}
      />
      <p mix={field.mix.description()}>نقرأ كل رسالة.</p>
    </div>
  )
}

export { Example }
