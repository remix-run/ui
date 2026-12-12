import { createRoot, on, type Handle } from "@remix-run/component"
import type { Toast, ToastItem } from "@ui-sdk/core/toast"
import { createToaster, createToastRegion } from "@ui-sdk/remix/toast"
import { toastProgressFixture as f } from "tests/fixtures/toast-progress.ts"

const toast = createToaster()

function Fixture(handle: Handle) {
  let bar = true
  const region = createToastRegion(handle, {
    toaster: toast,
    onChange: () => handle.update(),
  })

  return () => {
    const items = (region.region.toasts ?? []) as readonly ToastItem<string>[]
    return (
      <div class="fixture">
        <button>Before</button>
        <button
          mix={on("click", () => {
            toast(f.title, { id: f.id, duration: f.duration })
          })}
        >
          {f.show}
        </button>
        <button
          mix={on("click", () => {
            toast(f.kept, { duration: Infinity })
          })}
        >
          {f.keep}
        </button>
        <button
          mix={on("click", () => {
            toast.update(f.id, { title: f.updated })
          })}
        >
          {f.update}
        </button>
        <button
          mix={on("click", () => {
            bar = !bar
            handle.update()
          })}
        >
          {f.bar}
        </button>
        <section class="toast-region" mix={region.mix.region()}>
          <ol mix={region.mix.list()}>
            {items.map((item) => {
              const t = item.toast as Toast<string>
              return (
                <li
                  key={t.id}
                  class="toast"
                  mix={region.mix.root({ id: t.id })}
                >
                  <div mix={region.mix.title({ id: t.id })}>{t.title}</div>
                  {bar && region.progress({ id: t.id }).present ? (
                    <div
                      class="toast-progress"
                      mix={region.mix.progress({ id: t.id })}
                    />
                  ) : null}
                </li>
              )
            })}
          </ol>
        </section>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
