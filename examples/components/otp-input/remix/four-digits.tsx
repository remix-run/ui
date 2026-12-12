import type { Handle } from "@remix-run/component"
import { createOtpInput } from "@ui-sdk/remix/otp-input"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const code = createOtpInput(handle, {
    maxLength: 4,
    textAlign: "center",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>PIN</label>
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
