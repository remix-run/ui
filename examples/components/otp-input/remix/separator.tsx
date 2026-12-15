import type { Handle } from "remix/component"
import { createOTPInput } from "@ui-sdk/remix/otp-input"
import { Minus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const code = createOTPInput(handle, {
    maxLength: 6,
  })

  function group(indices: number[]) {
    return (
      <div mix={code.group()}>
        {indices.map((index) => {
          const slot = code.slot({ index })
          return (
            <span key={index} mix={slot}>
              {slot.state.char}
            </span>
          )
        })}
      </div>
    )
  }

  return () => (
    <div mix={code}>
      {group([0, 1])}
      <span mix={code.separator()}>
        <Icon icon={Minus} />
      </span>
      {group([2, 3])}
      <span mix={code.separator()}>
        <Icon icon={Minus} />
      </span>
      {group([4, 5])}
      <input aria-label="Verification code" mix={code.control()} />
    </div>
  )
}

export { Example }
