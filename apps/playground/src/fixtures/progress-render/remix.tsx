import { createRoot, on, type Handle } from "remix/component"
import { createAvatar } from "@ui-sdk/remix/avatar"
import { createOTPInput } from "@ui-sdk/remix/otp-input"
import { createProgress } from "@ui-sdk/remix/progress"

function Fixture(handle: Handle) {
  let value = 40
  const progress = createProgress(handle, { value })
  const avatar = createAvatar(handle)
  const otp = createOTPInput(handle, {
    maxLength: 4,
  })
  return () => {
    progress.setOptions({ value })
    const progressRoot = progress.root()
    const progressValue = progress.value()
    const avatarFallback = avatar.fallback()
    return (
      <div class="fixture">
        <button>Before</button>
        <section
          aria-label="Export"
          class={`gauge is-${progressRoot.state.status}`}
          mix={progressRoot}
        >
          <span mix={progressValue}>{progressValue.state.percent}% done</span>
          <div class="gauge-track" mix={progress.track()}>
            <div class="gauge-indicator" mix={progress.indicator()} />
          </div>
        </section>
        <div class="avatar" mix={avatar.root()}>
          <span
            class={`avatar-fallback is-${avatarFallback.state.loadingStatus}`}
            mix={avatarFallback}
          >
            RF
          </span>
        </div>
        <section class="otp" mix={otp.root()}>
          {[0, 1, 2, 3].map((index) => {
            const slot = otp.slot({ index })
            return (
              <span
                key={index}
                class={slot.state.active ? "otp-slot is-active" : "otp-slot"}
                mix={slot}
              >
                {slot.state.char ?? "·"}
              </span>
            )
          })}
          <input aria-label="PIN" mix={otp.control()} />
        </section>
        <button
          mix={on("click", () => {
            value = 100
            handle.update()
          })}
        >
          Finish
        </button>
        <button>After</button>
        <output role="status" aria-label="Last action" />
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
