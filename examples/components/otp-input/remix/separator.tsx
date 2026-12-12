import type { Handle } from "@remix-run/component"
import { createOtpInput } from "@ui-sdk/remix/otp-input"
import { Minus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const code = createOtpInput(handle, {
    maxLength: 6,
    onChange: () => handle.update(),
  })

  function group(indices: number[]) {
    return (
      <div mix={code.mix.group()}>
        {indices.map((index) => (
          <span key={index} mix={code.mix.slot({ index })}>
            {code.slot({ index }).char}
          </span>
        ))}
      </div>
    )
  }

  return () => (
    <div mix={code.mix.root()}>
      {group([0, 1])}
      <span mix={code.mix.separator()}>
        <Icon icon={Minus} />
      </span>
      {group([2, 3])}
      <span mix={code.mix.separator()}>
        <Icon icon={Minus} />
      </span>
      {group([4, 5])}
      <input aria-label="Verification code" mix={code.mix.control()} />
    </div>
  )
}

export { Example }
