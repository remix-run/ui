import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { invalid: true })
  const review = createTextarea(handle, { defaultValue: "Great." })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Review</label>
        <textarea mix={review} />
        <p mix={field.error({ match: true })}>Write at least 20 characters.</p>
      </field.Context>
    </div>
  )
}

export { Example }
