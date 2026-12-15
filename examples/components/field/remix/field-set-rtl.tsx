import { createFieldSet, createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const fieldSet = createFieldSet(handle)
  const streetField = createField(handle, { name: "street" })
  const streetInput = createInput(handle)
  const cityField = createField(handle, { name: "city" })
  const cityInput = createInput(handle)
  return () => (
    <fieldset dir="rtl" mix={fieldSet.set()}>
      <legend mix={fieldSet.legend()}>العنوان</legend>
      <p mix={fieldSet.description()}>نحتاج عنوانك لتوصيل طلبك.</p>
      <div mix={streetField}>
        <streetField.Context>
          <label mix={streetField.label()}>الشارع</label>
          <input mix={streetInput} />
        </streetField.Context>
      </div>
      <div mix={cityField}>
        <cityField.Context>
          <label mix={cityField.label()}>المدينة</label>
          <input mix={cityInput} />
        </cityField.Context>
      </div>
    </fieldset>
  )
}

export { Example }
