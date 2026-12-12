import { createRoot, type Handle } from "@remix-run/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { perfSize, mountWhenAsked, countRender } from "tests/fixtures/perf.ts"

const tips = Array.from({ length: perfSize() }, (_, index) => index + 1)

function Tip(handle: Handle<{ n: number }>) {
  const tip = createTooltip(handle, { delay: 0 })
  const { n } = handle.props
  return () => {
    countRender("trigger")
    countRender("tooltip")
    return (
      <div class="tooltip-row">
        <button class="tooltip-trigger" mix={tip.mix.trigger()}>
          Tip {n}
        </button>
        <div class="tooltip" mix={tip.mix.content()}>
          Hint {n}
        </div>
      </div>
    )
  }
}

function Fixture() {
  return () => (
    <div class="fixture tooltip-page" style={{ flexWrap: "wrap" }}>
      <button>Before</button>
      {tips.map((n) => (
        <Tip key={n} n={n} />
      ))}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}

export { mount }
