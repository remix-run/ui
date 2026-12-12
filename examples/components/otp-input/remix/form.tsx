import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createOtpInput, type OTPInputOptions } from "@ui-sdk/remix/otp-input"
import { useLog } from "../../../shared/remix/log"

function Code(
  handle: Handle<OTPInputOptions & { label: string; description?: string }>
) {
  const { label, description, ...options } = handle.props
  const field = createField(handle, { onChange: () => handle.update() })
  const code = createOtpInput(handle, {
    ...options,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>{label}</label>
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
      {description && <p mix={field.mix.description()}>{description}</p>}
      {field.error.present && (
        <p mix={field.mix.error()}>{field.error.message}</p>
      )}
    </div>
  )
}

function Example(handle: Handle) {
  const log = useLog(handle)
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
