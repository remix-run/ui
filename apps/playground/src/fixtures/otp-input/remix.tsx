import { createRoot, on, type Handle } from "remix/component"
import {
  createOTPInput,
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

  const codeOtp = createOTPInput(handle, {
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
  })

  const recoveryOtp = createOTPInput(handle, {
    maxLength: recovery.length,
    pattern: "alphanumeric",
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
          <div class="otp" mix={codeOtp.root()}>
            {code.groups.map((size, group) => (
              <>
                {group > 0 ? (
                  <div class="otp-separator" mix={codeOtp.separator()}>
                    -
                  </div>
                ) : null}
                <div class="otp-group" mix={codeOtp.group()}>
                  {Array.from({ length: size }, () => {
                    const i = index++
                    const entry = codeOtp.slot({ index: i })
                    return (
                      <div key={i} class="otp-slot" mix={entry}>
                        {entry.state.char}
                      </div>
                    )
                  })}
                </div>
              </>
            ))}
            <input aria-label={code.label} mix={codeOtp.control()} />
          </div>
          <button type="submit">{form.submit}</button>
          <button type="reset">{form.reset}</button>
        </form>
        <div class="otp" mix={recoveryOtp.root()}>
          <div class="otp-group" mix={recoveryOtp.group()}>
            {Array.from({ length: recovery.length }, (_, slot) => {
              const entry = recoveryOtp.slot({ index: slot })
              return (
                <div key={slot} class="otp-slot" mix={entry}>
                  {entry.state.char}
                </div>
              )
            })}
          </div>
          <input aria-label={recovery.label} mix={recoveryOtp.control()} />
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
