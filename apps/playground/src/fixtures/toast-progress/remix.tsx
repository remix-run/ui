import { createRoot, on, type Handle } from "remix/component"
import { createToaster, createToastRegion } from "@ui-sdk/remix/toast"
import { toastProgressFixture as f } from "tests/fixtures/toast-progress.ts"

const toast = createToaster()

function Fixture(handle: Handle) {
  let bar = true
  const region = createToastRegion(handle, {
    toaster: toast,
  })

  return () => {
    const regionPart = region.region()
    const items = regionPart.state.toasts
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
        <section class="toast-region" mix={regionPart}>
          <ol mix={region.list()}>
            {items.map((item) => {
              const t = item.toast
              const root = region.root({ id: t.id })
              const regionProgress = root.progress()
              return (
                <li key={t.id} class="toast" mix={root}>
                  <div mix={root.title()}>{t.title}</div>
                  {bar && regionProgress.present ? (
                    <div class="toast-progress" mix={regionProgress} />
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
