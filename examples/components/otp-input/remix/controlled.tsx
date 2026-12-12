import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createOtpInput } from "@ui-sdk/remix/otp-input"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  let value = ""
  const options = () => ({
    value,
    onValueChange(next: string, details: { reason: string }) {
      value = next
      code.instance.setOptions({ ...options(), id: code.instance.id })
      log(`${next || "Empty"} (${details.reason})`)
    },
  })
  const code = createOtpInput(handle, {
    ...options(),
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>One-time password</label>
      <div mix={code.mix.root()}>
        <div mix={code.mix.group()}>
          {code.root.slots.map((slot, index) => (
            <span key={index} mix={code.mix.slot({ index })}>
              {slot.char}
            </span>
          ))}
        </div>
        <input mix={[field.mix.control(), code.mix.control()]} />
      </div>
    </div>
  )
}

export { Example }
