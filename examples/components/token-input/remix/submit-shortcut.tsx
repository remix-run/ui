import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createTokenInput, toLabel } from "@ui-sdk/remix/token-input"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const input = createTokenInput(handle, {
    submitShortcut: "mod+enter",
    onSubmit: (value) => log(`Sent ${toLabel(value)}`),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Message</label>
      <div
        mix={[
          field.mix.control(),
          input.mix.editor({ placeholder: "Write a message…" }),
        ]}
      />
    </div>
  )
}

export { Example }
