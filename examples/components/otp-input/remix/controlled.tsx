import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createOTPInput } from "@ui-sdk/remix/otp-input"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  let value = ""

  const code = createOTPInput(handle, {
    value,
    onValueChange(next, details) {
      value = next
      handle.update()
      log(`${next || "Empty"} (${details.reason})`)
    },
  })
  return () => {
    code.setOptions({ value })
    const root = code.root()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>One-time password</label>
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
