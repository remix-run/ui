import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createOTPInput } from "@ui-sdk/remix/otp-input"

function Example(handle: Handle) {
  let invalid = true
  const field = createField(handle, { invalid })
  const code = createOTPInput(handle, {
    defaultValue: "482913",
    onValueChange() {
      invalid = false
      handle.update()
    },
  })
  return () => {
    field.setOptions({ invalid })
    const root = code.root()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Verification code</label>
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
          <p mix={field.error()}>That code has expired. Request a new one.</p>
        </field.Context>
      </div>
    )
  }
}

export { Example }
