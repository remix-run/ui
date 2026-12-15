import { createRoot, type Handle } from "remix/component"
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
  const { resizable, id, index } = handle.props
  const props = { id, defaultSize: index < 2 ? 25 : undefined }
  const watched = index % 2 !== 0
  const panel = resizable.panel(props)
  if (watched) {
    panel.subscribe(handle)
  }

  return () => {
    countRender(watched ? "watched" : "plain")
    return (
      <div
        class="resizable-panel"
        data-size={watched ? Math.round(panel.state.size) : undefined}
        mix={panel}
      >
        {handle.props.label}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const resizable = createResizable({ id: handle.id, signal: handle.signal })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="resizable-perf" mix={resizable.root()}>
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
                mix={resizable.handle()}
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
