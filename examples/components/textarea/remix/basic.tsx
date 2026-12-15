import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { name: "message" })
  const message = createTextarea(handle)
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Message</label>
        <textarea
          name="message"
          placeholder="Type your message here…"
          mix={message}
        />
      </field.Context>
    </div>
  )
}

export { Example }
