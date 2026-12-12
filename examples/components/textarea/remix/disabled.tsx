import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { textarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const field = createField(handle, { disabled: true })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Reply</label>
      <textarea
        disabled
        mix={[
          field.mix.control(),
          textarea({ defaultValue: "Replies are closed for this thread." }),
        ]}
      />
    </div>
  )
}

export { Example }
