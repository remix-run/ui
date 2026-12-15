import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { name: "notes" })
  const notes = createTextarea(handle, { autoResize: true })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Notes</label>
        <textarea
          name="notes"
          placeholder="Add notes for the delivery driver…"
          mix={notes}
        />
        <p mix={field.description()}>Your driver sees these notes.</p>
      </field.Context>
    </div>
  )
}

export { Example }
