import { createRoot, on, type Handle } from "@remix-run/component"
import {
  createOtpInput,
  createOTPInputController,
} from "@ui-sdk/remix/otp-input"
import {
  otpInputAction,
  otpInputFixture,
  otpInputOptions,
} from "tests/fixtures/otp-input.ts"

const controller = createOTPInputController()

function Fixture(handle: Handle) {
  let action = ""
  let submitted = ""
  const { cancel, ...options } = otpInputOptions()
  const { code, recovery, form } = otpInputFixture

  const codeOtp = createOtpInput(handle, {
    name: code.name,
    maxLength: code.length,
    controller,
    ...options,
    onValueChange: (value, details) => {
      if (cancel && value.includes(cancel)) {
        return details.cancel()
      }
      action = otpInputAction.change(value, details.reason)
      handle.update()
    },
    onValueCommit: (value) => {
      action = otpInputAction.complete(value)
      handle.update()
    },
    onChange: () => handle.update(),
  })

  const recoveryOtp = createOtpInput(handle, {
    maxLength: recovery.length,
    pattern: "alphanumeric",
    onChange: () => handle.update(),
  })

  return () => {
    let index = 0
    return (
      <div class="fixture">
        <button>Before</button>
        <form
          aria-label={form.label}
          mix={on("submit", (event) => {
            event.preventDefault()
            submitted = String(new FormData(event.currentTarget).get(code.name))
            handle.update()
          })}
        >
          <div class="otp" mix={codeOtp.mix.root()}>
            {code.groups.map((size, group) => (
              <>
                {group > 0 ? (
                  <div class="otp-separator" mix={codeOtp.mix.separator()}>
                    -
                  </div>
                ) : null}
                <div class="otp-group" mix={codeOtp.mix.group()}>
                  {Array.from({ length: size }, () => {
                    const i = index++
                    return (
                      <div
                        key={i}
                        class="otp-slot"
                        mix={codeOtp.mix.slot({ index: i })}
                      >
                        {codeOtp.slot({ index: i }).char}
                      </div>
                    )
                  })}
                </div>
              </>
            ))}
            <input aria-label={code.label} mix={codeOtp.mix.control()} />
          </div>
          <button type="submit">{form.submit}</button>
          <button type="reset">{form.reset}</button>
        </form>
        <div class="otp" mix={recoveryOtp.mix.root()}>
          <div class="otp-group" mix={recoveryOtp.mix.group()}>
            {Array.from({ length: recovery.length }, (_, slot) => (
              <div
                key={slot}
                class="otp-slot"
                mix={recoveryOtp.mix.slot({ index: slot })}
              >
                {recoveryOtp.slot({ index: slot }).char}
              </div>
            ))}
          </div>
          <input aria-label={recovery.label} mix={recoveryOtp.mix.control()} />
        </div>
        <button
          mix={on("click", () => {
            controller.setValue(otpInputFixture.filled)
          })}
        >
          Fill code
        </button>
        <button
          mix={on("click", () => {
            controller.clear()
          })}
        >
          Clear code
        </button>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output aria-label="Submitted">{submitted}</output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
