import { createRoot, type Handle } from "remix/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { perfSize, mountWhenAsked, countRender } from "tests/fixtures/perf.ts"

const tips = Array.from({ length: perfSize() }, (_, index) => index + 1)

function Tip(handle: Handle<{ n: number }>) {
  const tip = createTooltip(
    { id: handle.id, signal: handle.signal },
    { delay: 0 }
  )
  const { n } = handle.props
  return () => {
    countRender("trigger")
    countRender("tooltip")
    return (
      <div class="tooltip-row">
        <button class="tooltip-trigger" mix={tip.trigger()}>
          Tip {n}
        </button>
        <div class="tooltip" mix={tip.content()}>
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
