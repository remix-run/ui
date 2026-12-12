import { createRoot, type Handle } from "@remix-run/component"
import { createTimeline } from "@ui-sdk/remix/timeline"
import { perfSize, mountWhenAsked, perfItems } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())

function Fixture(handle: Handle) {
  const tl = createTimeline(handle)
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div aria-label="Activity" mix={tl.mix.root()}>
        {items.map(({ value, label }) => (
          <div key={value} mix={tl.mix.item({ value })}>
            <div mix={tl.mix.marker({ value })} />
            <div mix={tl.mix.connector({ value })} />
            <div mix={tl.mix.title({ value })}>{label}</div>
            <time datetime="2026-11-10" mix={tl.mix.time({ value })}>
              Nov 10
            </time>
            <div mix={tl.mix.description({ value })}>Something happened.</div>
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
