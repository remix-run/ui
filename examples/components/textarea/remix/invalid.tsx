import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { textarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { invalid: true })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Review</label>
      <textarea
        mix={[field.mix.control(), textarea({ defaultValue: "Great." })]}
      />
      <p mix={field.mix.error({ match: true })}>
        Write at least 20 characters.
      </p>
    </div>
  )
}

export { Example }
