import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createOtpInput } from "@ui-sdk/remix/otp-input"

function Example(handle: Handle) {
  const field = createField(handle, {
    invalid: true,
    onChange: () => handle.update(),
  })
  const code = createOtpInput(handle, {
    defaultValue: "482913",
    onValueChange() {
      field.instance.setOptions({ invalid: false, id: field.instance.id })
    },
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Verification code</label>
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
      {field.error.present && (
        <p mix={field.mix.error()}>That code has expired. Request a new one.</p>
      )}
    </div>
  )
}

export { Example }
