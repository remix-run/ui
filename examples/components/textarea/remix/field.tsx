import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { name: "feedback" })
  const feedback = createTextarea(handle)
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Feedback</label>
        <textarea
          name="feedback"
          placeholder="What could we do better?"
          mix={feedback}
        />
        <p mix={field.description()}>Only the product team can see this.</p>
      </field.Context>
    </div>
  )
}

export { Example }
