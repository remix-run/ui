import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { textarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { name: "feedback" })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Feedback</label>
      <textarea
        name="feedback"
        placeholder="What could we do better?"
        mix={[field.mix.control(), textarea()]}
      />
      <p mix={field.mix.description()}>Only the product team can see this.</p>
    </div>
  )
}

export { Example }
