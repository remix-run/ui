import { createRoot, type Handle } from "@remix-run/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"

const notes = Array.from({ length: 40 }, (_, index) => `Note ${index + 1}`)
const renders = { root: 0 }
const vertical = { id: "vertical", orientation: "vertical" } as const

function ScrollContent(
  handle: Handle<{ area: ReturnType<typeof createScrollArea>; atEnd: boolean }>
) {
  return () => {
    const { area, atEnd } = handle.props
    renders.root++
    return (
      <section class="scroll-area" mix={area.mix.root()}>
        <p class="render-status">{atEnd ? "At end" : "Reading"}</p>
        <article
          class="scroll-area-viewport"
          role="region"
          aria-label="Notes"
          mix={area.mix.viewport()}
        >
          {notes.map((note) => (
            <p key={note} class="scroll-area-item">
              {note}
            </p>
          ))}
        </article>
        <div class="scroll-area-scrollbar" mix={area.mix.scrollbar(vertical)}>
          <div class="scroll-area-thumb" mix={area.mix.thumb(vertical)} />
        </div>
      </section>
    )
  }
}

function Fixture(handle: Handle) {
  const area = createScrollArea(handle)
  let atEnd = area.root.atEnd
  const stop = area.instance.subscribe(() => {
    const next = area.root.atEnd
    if (next !== atEnd) {
      atEnd = next
      handle.update()
    }
  })
  handle.signal.addEventListener("abort", stop, { once: true })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <ScrollContent area={area} atEnd={atEnd} />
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
