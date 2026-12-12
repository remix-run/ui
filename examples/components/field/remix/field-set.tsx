import {
  createFieldSet,
  createFieldGroup,
  createField,
} from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const fieldSet = createFieldSet(handle)
  const fieldGroup = createFieldGroup(handle, {
    onChange: () => handle.update(),
  })
  const field = createField(handle, { name: "street" })
  const input = createInput(handle, { onChange: () => handle.update() })
  const field1 = createField(handle, { name: "city" })
  const input2 = createInput(handle, { onChange: () => handle.update() })
  const field3 = createField(handle, { name: "postal-code" })
  const input4 = createInput(handle, { onChange: () => handle.update() })
  return () => (
    <fieldset mix={fieldSet.mix.set()}>
      <legend mix={fieldSet.mix.legend()}>Address</legend>
      <p mix={fieldSet.mix.description()}>
        We need your address to deliver your order.
      </p>
      <div mix={fieldGroup.mix.group()}>
        <div mix={field.mix.root()}>
          <label mix={field.mix.label()}>Street address</label>
          <input
            autoComplete="street-address"
            mix={[field.mix.control(), input.mix.root()]}
          />
        </div>
        <div data-slot="grid">
          <div mix={field1.mix.root()}>
            <label mix={field1.mix.label()}>City</label>
            <input
              autoComplete="address-level2"
              mix={[field1.mix.control(), input2.mix.root()]}
            />
          </div>
          <div mix={field3.mix.root()}>
            <label mix={field3.mix.label()}>Postal code</label>
            <input
              autoComplete="postal-code"
              mix={[field3.mix.control(), input4.mix.root()]}
            />
          </div>
        </div>
      </div>
    </fieldset>
  )
}

export { Example }
