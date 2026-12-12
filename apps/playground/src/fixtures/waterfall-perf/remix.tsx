import { createRoot, type Handle } from "@remix-run/component"
import { createWaterfall } from "@ui-sdk/remix/waterfall"
import { mountWhenAsked, perfSize } from "tests/fixtures/perf.ts"
import { flatWaterfall, longTrace } from "tests/fixtures/waterfall.ts"
import { trackRender } from "../../remix-perf"

const trace = longTrace(perfSize(200))
const spans = flatWaterfall(trace)
function Fixture(handle: Handle) {
  const wf = createWaterfall(handle, { items: trace })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div aria-label="Long trace" mix={wf.mix.root()}>
        {spans.map(({ value, children, label, status }) => (
          <div key={value} mix={[wf.mix.row(value), trackRender("row")]}>
            <div mix={wf.mix.rowHeader({ value })}>
              {children && <span mix={wf.mix.indicator({ value })} />}
              {label}
            </div>
            <div mix={wf.mix.cell({ value, id: `status-${value}` })}>
              {status}
            </div>
            <div mix={[wf.mix.bar({ value }), trackRender("bar")]} />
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
