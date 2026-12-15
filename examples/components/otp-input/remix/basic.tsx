import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createOTPInput } from "@ui-sdk/remix/otp-input"
import { Minus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle)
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
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Verification code</label>
        <div mix={code}>
          {group([0, 1, 2])}
          <span mix={code.separator()}>
            <Icon icon={Minus} />
          </span>
          {group([3, 4, 5])}
          <input mix={code.control()} />
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
