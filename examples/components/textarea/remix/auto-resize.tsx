import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { textarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { name: "notes" })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Notes</label>
      <textarea
        name="notes"
        placeholder="Add notes for the delivery driver…"
        mix={[field.mix.control(), textarea({ autoResize: true })]}
      />
      <p mix={field.mix.description()}>Your driver sees these notes.</p>
    </div>
  )
}

export { Example }
