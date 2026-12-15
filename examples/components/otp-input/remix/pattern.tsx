import type { Handle } from "remix/component"
import { createOTPInput } from "@ui-sdk/remix/otp-input"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const code = createOTPInput(handle, {
    maxLength: 6,
    pattern: /[0-9A-F]/i,
    inputMode: "text",
  })
  return () => {
    const root = code.root()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Device code</label>
          <div mix={root}>
            <div mix={code.group()}>
              {root.state.slots.map((slot, index) => (
                <span key={index} mix={code.slot({ index })}>
                  {slot.char}
                </span>
              ))}
            </div>
            <input mix={code.control()} />
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
