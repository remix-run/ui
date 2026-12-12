import { createRoot, type Handle } from "@remix-run/component"
import { subscribe } from "@ui-sdk/core/renderer"
import { createResizable } from "@ui-sdk/remix/resizable"
import { countRender, perfItems, perfSize } from "tests/fixtures/perf.ts"

const panels = perfItems(perfSize())
type Resizable = ReturnType<typeof createResizable>

function Panel(
  handle: Handle<{
    resizable: Resizable
    id: string
    label: string
    index: number
  }>
) {
  const { resizable, id, label, index } = handle.props
  const props = { id, defaultSize: index < 2 ? 25 : undefined }
  const watched = index % 2 !== 0
  if (watched) {
    const part = resizable.instance.part("panel", props)
    let size = resizable.panel(props).size
    handle.queueTask(() => {
      const stop = subscribe(
        part,
        () => {
          const next = resizable.panel(props).size
          if (next !== size) {
            size = next
            handle.update()
          }
        },
        props
      )
      handle.signal.addEventListener("abort", stop, { once: true })
    })
  }

  return () => {
    countRender(watched ? "watched" : "plain")
    return (
      <div
        class="resizable-panel"
        data-size={
          watched ? Math.round(resizable.panel(props).size) : undefined
        }
        mix={resizable.mix.panel(props)}
      >
        {label}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const resizable = createResizable(handle)
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="resizable-perf" mix={resizable.mix.root()}>
        {panels.flatMap(({ value, label }, index) => {
          if (index > 0) {
            countRender("handle")
          }
          return [
            index > 0 && (
              <div
                key={`handle-${value}`}
                class="resizable-perf-handle"
                aria-label={`Handle ${index}`}
                mix={resizable.mix.handle()}
              />
            ),
            <Panel
              key={value}
              resizable={resizable}
              id={value}
              label={label}
              index={index}
            />,
          ]
        })}
      </div>
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
