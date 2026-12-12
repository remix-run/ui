import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createOtpInput } from "@ui-sdk/remix/otp-input"
import { Minus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle)
  const code = createOtpInput(handle, {
    maxLength: 8,
    pattern: "alphanumeric",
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
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Recovery code</label>
      <div mix={code.mix.root()}>
        {group([0, 1, 2, 3])}
        <span mix={code.mix.separator()}>
          <Icon icon={Minus} />
        </span>
        {group([4, 5, 6, 7])}
        <input mix={[field.mix.control(), code.mix.control()]} />
      </div>
    </div>
  )
}

export { Example }
