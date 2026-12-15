import {
  createFieldSet,
  createFieldGroup,
  createField,
} from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const fieldSet = createFieldSet(handle)
  const fieldGroup = createFieldGroup(handle)
  const streetField = createField(handle, { name: "street" })
  const streetInput = createInput(handle)
  const cityField = createField(handle, { name: "city" })
  const cityInput = createInput(handle)
  const postalField = createField(handle, { name: "postal-code" })
  const postalInput = createInput(handle)
  return () => (
    <fieldset mix={fieldSet.set()}>
      <legend mix={fieldSet.legend()}>Address</legend>
      <p mix={fieldSet.description()}>
        We need your address to deliver your order.
      </p>
      <div mix={fieldGroup.group()}>
        <div mix={streetField}>
          <streetField.Context>
            <label mix={streetField.label()}>Street address</label>
            <input autoComplete="street-address" mix={streetInput} />
          </streetField.Context>
        </div>
        <div data-slot="grid">
          <div mix={cityField}>
            <cityField.Context>
              <label mix={cityField.label()}>City</label>
              <input autoComplete="address-level2" mix={cityInput} />
            </cityField.Context>
          </div>
          <div mix={postalField}>
            <postalField.Context>
              <label mix={postalField.label()}>Postal code</label>
              <input autoComplete="postal-code" mix={postalInput} />
            </postalField.Context>
          </div>
        </div>
      </div>
    </fieldset>
  )
}

export { Example }
