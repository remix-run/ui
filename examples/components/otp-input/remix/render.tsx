import type { Handle } from "@remix-run/component"
import { createOtpInput } from "@ui-sdk/remix/otp-input"

function Example(handle: Handle) {
  const code = createOtpInput(handle, {
    maxLength: 5,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={code.mix.root()}>
      <div mix={code.mix.group()}>
        {code.root.slots.map((slot, index) => (
          <span key={index} mix={code.mix.slot({ index })}>
            {slot.char ?? (slot.hasFakeCaret && <span />)}
          </span>
        ))}
      </div>
      <input aria-label="Invite code" mix={code.mix.control()} />
    </div>
  )
}

export { Example }
