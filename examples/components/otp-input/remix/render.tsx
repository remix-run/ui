import type { Handle } from "remix/component"
import { createOTPInput } from "@ui-sdk/remix/otp-input"

function Example(handle: Handle) {
  const code = createOTPInput(handle, {
    maxLength: 5,
  })
  return () => {
    const root = code.root()
    return (
      <div mix={root}>
        <div mix={code.group()}>
          {root.state.slots.map((slot, index) => (
            <span key={index} mix={code.slot({ index })}>
              {slot.char ?? (slot.hasFakeCaret && <span />)}
            </span>
          ))}
        </div>
        <input aria-label="Invite code" mix={code.control()} />
      </div>
    )
  }
}

export { Example }
