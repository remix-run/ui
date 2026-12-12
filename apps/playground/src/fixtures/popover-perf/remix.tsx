import { createRoot, type Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { perfSize, perfItems, perfModal } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())
const modal = perfModal()
function Row(handle: Handle<{ label: string }>) {
  const popover = createPopover(handle, {
    modal,
    onPresent: () => handle.update(),
  })
  const { label } = handle.props
  return () => (
    <>
      <button mix={popover.mix.trigger()}>{label}</button>
      {popover.content.present && (
        <div class="popup" aria-label={label} mix={popover.mix.content()}>
          {label} details.<button mix={popover.mix.close()}>Close</button>
        </div>
      )}
    </>
  )
}

function Fixture(handle: Handle) {
  return () => (
    <div class="fixture" style={{ flexWrap: "wrap" }}>
      <button>Before</button>
      {items.map((item) => (
        <Row key={item.value} label={item.label} />
      ))}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
