import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTokenInput, toLabel } from "@ui-sdk/remix/token-input"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const input = createTokenInput(handle, {
    submitShortcut: "mod+enter",
    onSubmit: (value) => log(`Sent ${toLabel(value)}`),
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Message</label>
        <div mix={input.editor({ placeholder: "Write a message…" })} />
      </field.Context>
    </div>
  )
}

export { Example }
