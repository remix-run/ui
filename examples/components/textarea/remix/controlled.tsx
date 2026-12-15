import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  let value = "Product designer in Lisbon. I write about type and interfaces."
  const field = createField(handle, { name: "bio" })
  const bio = createTextarea(handle, {
    value,
    onValueChange(next) {
      value = next
      handle.update()
    },
  })
  return () => {
    bio.setOptions({ value })
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Bio</label>
          <textarea name="bio" maxLength={160} mix={bio} />
          <p mix={field.description()}>{value.length} / 160 characters</p>
        </field.Context>
      </div>
    )
  }
}

export { Example }
