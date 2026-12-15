import type { Handle } from "remix/component"
import { createOTPInput } from "@ui-sdk/remix/otp-input"
import { createField } from "@ui-sdk/remix/field"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const code = createOTPInput(handle, {
    maxLength: 6,
    onValueCommit: (value, details) =>
      log(`Checking ${value} (${details.reason})`),
  })
  return () => {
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
        </field.Context>
      </div>
    )
  }
}

export { Example }
