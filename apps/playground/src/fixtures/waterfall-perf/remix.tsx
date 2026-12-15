import { createRoot, type Handle } from "remix/component"
import { createWaterfall } from "@ui-sdk/remix/waterfall"
import { mountWhenAsked, perfSize } from "tests/fixtures/perf.ts"
import { flatWaterfall, longTrace } from "tests/fixtures/waterfall.ts"
import { trackRender } from "../../remix-perf"

const trace = longTrace(perfSize(200))
const spans = flatWaterfall(trace)
function Fixture(handle: Handle) {
  const wf = createWaterfall(
    { id: handle.id, signal: handle.signal },
    { items: trace }
  )
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div aria-label="Long trace" mix={wf.root()}>
        {spans.map(({ value, children, label, status }) => (
          <div key={value} mix={[wf.row(value), trackRender("row")]}>
            <div mix={wf.rowHeader({ value })}>
              {children && <span mix={wf.indicator({ value })} />}
              {label}
            </div>
            <div mix={wf.cell({ value, id: `status-${value}` })}>{status}</div>
            <div mix={[wf.bar({ value }), trackRender("bar")]} />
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
