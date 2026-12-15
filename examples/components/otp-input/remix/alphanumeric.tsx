import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createOTPInput } from "@ui-sdk/remix/otp-input"
import { Minus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle)
  const code = createOTPInput(handle, {
    maxLength: 8,
    pattern: "alphanumeric",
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
        <label mix={field.label()}>Recovery code</label>
        <div mix={code}>
          {group([0, 1, 2, 3])}
          <span mix={code.separator()}>
            <Icon icon={Minus} />
          </span>
          {group([4, 5, 6, 7])}
          <input mix={code.control()} />
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
