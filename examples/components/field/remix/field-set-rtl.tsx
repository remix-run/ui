import { createFieldSet, createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const fieldSet = createFieldSet(handle)
  const field = createField(handle, { name: "street" })
  const input = createInput(handle, { onChange: () => handle.update() })
  const field1 = createField(handle, { name: "city" })
  const input2 = createInput(handle, { onChange: () => handle.update() })
  return () => (
    <fieldset dir="rtl" mix={fieldSet.mix.set()}>
      <legend mix={fieldSet.mix.legend()}>العنوان</legend>
      <p mix={fieldSet.mix.description()}>نحتاج عنوانك لتوصيل طلبك.</p>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>الشارع</label>
        <input mix={[field.mix.control(), input.mix.root()]} />
      </div>
      <div mix={field1.mix.root()}>
        <label mix={field1.mix.label()}>المدينة</label>
        <input mix={[field1.mix.control(), input2.mix.root()]} />
      </div>
    </fieldset>
  )
}

export { Example }
