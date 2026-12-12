import { createRoot, on, type Handle } from "@remix-run/component"
import { createAvatar } from "@ui-sdk/remix/avatar"
import { createOtpInput } from "@ui-sdk/remix/otp-input"
import { createProgress } from "@ui-sdk/remix/progress"

function Fixture(handle: Handle) {
  const progress = createProgress(handle, {
    value: 40,
    onChange: () => handle.update(),
  })
  const avatar = createAvatar(handle, { onChange: () => handle.update() })
  const otp = createOtpInput(handle, {
    maxLength: 4,
    onChange: () => handle.update(),
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <section
        aria-label="Export"
        class={`gauge is-${progress.root.status}`}
        mix={progress.mix.root()}
      >
        <span mix={progress.mix.value()}>{progress.value.percent}% done</span>
        <div class="gauge-track" mix={progress.mix.track()}>
          <div class="gauge-indicator" mix={progress.mix.indicator()} />
        </div>
      </section>
      <div class="avatar" mix={avatar.mix.root()}>
        <span
          class={`avatar-fallback is-${avatar.fallback.loadingStatus}`}
          mix={avatar.mix.fallback()}
        >
          RF
        </span>
      </div>
      <section class="otp" mix={otp.mix.root()}>
        {[0, 1, 2, 3].map((index) => {
          const { active, char } = otp.slot({ index })
          return (
            <span
              key={index}
              class={active ? "otp-slot is-active" : "otp-slot"}
              mix={otp.mix.slot({ index })}
            >
              {char ?? "·"}
            </span>
          )
        })}
        <input aria-label="PIN" mix={otp.mix.control()} />
      </section>
      <button
        mix={on("click", () =>
          progress.instance.setOptions({ id: progress.instance.id, value: 100 })
        )}
      >
        Finish
      </button>
      <button>After</button>
      <output role="status" aria-label="Last action" />
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
