import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { textarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { name: "message" })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Message</label>
      <textarea
        name="message"
        placeholder="Type your message here…"
        mix={[field.mix.control(), textarea()]}
      />
    </div>
  )
}

export { Example }
