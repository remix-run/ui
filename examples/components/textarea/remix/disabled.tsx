import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { disabled: true })
  const reply = createTextarea(handle, {
    defaultValue: "Replies are closed for this thread.",
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Reply</label>
        <textarea disabled mix={reply} />
      </field.Context>
    </div>
  )
}

export { Example }
