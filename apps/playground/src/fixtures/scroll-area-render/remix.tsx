import { createRoot, type Handle } from "remix/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"

const notes = Array.from({ length: 40 }, (_, index) => `Note ${index + 1}`)
const renders = { root: 0 }
const vertical = { id: "vertical", orientation: "vertical" } as const

function ScrollContent(
  handle: Handle<{ area: ReturnType<typeof createScrollArea> }>
) {
  const { area } = handle.props
  const root = area.root()
  root.subscribe(handle, "atEnd")

  return () => {
    renders.root++
    return (
      <section class="scroll-area" mix={root}>
        <p class="render-status">{root.state.atEnd ? "At end" : "Reading"}</p>
        <article
          class="scroll-area-viewport"
          role="region"
          aria-label="Notes"
          mix={area.viewport()}
        >
          {notes.map((note) => (
            <p key={note} class="scroll-area-item">
              {note}
            </p>
          ))}
        </article>
        <div class="scroll-area-scrollbar" mix={area.scrollbar(vertical)}>
          <div class="scroll-area-thumb" mix={area.thumb(vertical)} />
        </div>
      </section>
    )
  }
}

function Fixture(handle: Handle) {
  const area = createScrollArea({ id: handle.id, signal: handle.signal })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <ScrollContent area={area} />
      <button>After</button>
      <output role="status" aria-label="Last action" />
    </div>
  )
}

function mount(root: HTMLElement) {
  Object.assign(window, { renders })
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
