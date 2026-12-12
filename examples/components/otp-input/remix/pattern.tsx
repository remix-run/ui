import type { Handle } from "@remix-run/component"
import { createOtpInput } from "@ui-sdk/remix/otp-input"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const code = createOtpInput(handle, {
    maxLength: 6,
    pattern: /[0-9A-F]/i,
    inputMode: "text",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Device code</label>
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
