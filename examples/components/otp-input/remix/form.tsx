import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createOTPInput, type OTPInputOptions } from "@ui-sdk/remix/otp-input"
import { getLog } from "../../../shared/remix/log"

function Code(
  handle: Handle<OTPInputOptions & { label: string; description?: string }>
) {
  const { label: _label, description: _description, ...initial } = handle.props
  const field = createField(handle)
  const code = createOTPInput(handle, initial)
  return () => {
    const { label, description, ...options } = handle.props
    code.setOptions(options)
    const root = code.root()
    const error = field.error()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>{label}</label>
          <div mix={root}>
            <div mix={code.group()}>
              {root.state.slots.map((slot, index) => (
                <span key={index} mix={code.slot({ index })}>
                  {slot.char}
                </span>
              ))}
            </div>
            <input mix={code.control()} />
          </div>
          {description && <p mix={field.description()}>{description}</p>}
          <p mix={error}>{error.state.message}</p>
        </field.Context>
      </div>
    )
  }
}

function Example(handle: Handle) {
  const log = getLog(handle)
  return () => (
    <div data-slot="stack">
      <form
        id="verify-sign-in"
        mix={on("submit", (event) => {
          event.preventDefault()
          const data = [...new FormData(event.currentTarget)].map(
            ([name, value]) => `${name}=${value}`
          )
          log(`Submitted ${data.join(", ")}`)
        })}
      >
        <Code
          name="code"
          label="Verification code"
          description="Enter the six-digit code we sent to hollis@example.com."
          required
        />
      </form>
      <Code
        name="recovery"
        label="Recovery code (optional)"
        form="verify-sign-in"
        maxLength={8}
        pattern="alphanumeric"
      />
      <div data-slot="row">
        <button type="reset" form="verify-sign-in">
          Reset
        </button>
        <button type="submit" form="verify-sign-in" data-variant="solid">
          Verify
        </button>
      </div>
    </div>
  )
}

export { Example }
