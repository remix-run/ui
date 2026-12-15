import { createRoot, type Handle } from "remix/component"
import { createTimeline } from "@ui-sdk/remix/timeline"
import { perfSize, mountWhenAsked, perfItems } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())

function Fixture(handle: Handle) {
  const tl = createTimeline({ id: handle.id, signal: handle.signal })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div aria-label="Activity" mix={tl.root()}>
        {items.map(({ value, label }) => (
          <div key={value} mix={tl.item({ value })}>
            <div mix={tl.marker({ value })} />
            <div mix={tl.connector({ value })} />
            <div mix={tl.title({ value })}>{label}</div>
            <time datetime="2026-11-10" mix={tl.time({ value })}>
              Nov 10
            </time>
            <div mix={tl.description({ value })}>Something happened.</div>
          </div>
        ))}
      </div>
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}

export { mount }
