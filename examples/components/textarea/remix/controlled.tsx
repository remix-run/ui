import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  let value = "Product designer in Lisbon. I write about type and interfaces."
  const field = createField(handle, { name: "bio" })
  const options = () => ({
    value,
    onValueChange(next: string) {
      value = next
      bio.instance.setOptions({ ...options(), id: bio.instance.id })
      handle.update()
    },
  })
  const bio = createTextarea(handle, options())
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Bio</label>
      <textarea
        name="bio"
        maxLength={160}
        mix={[field.mix.control(), bio.mix.root()]}
      />
      <p mix={field.mix.description()}>{value.length} / 160 characters</p>
    </div>
  )
}

export { Example }
