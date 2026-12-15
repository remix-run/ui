import { createRoot, type Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { perfSize, perfItems, perfModal } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())
const modal = perfModal()
function Row(handle: Handle<{ label: string }>) {
  const popover = createPopover(handle, {
    modal,
  })
  const { label } = handle.props
  return () => {
    const popoverContent = popover.content()
    return (
      <>
        <button mix={popover.trigger()}>{label}</button>
        {popoverContent.present && (
          <div class="popup" aria-label={label} mix={popoverContent}>
            {label} details.<button mix={popover.close()}>Close</button>
          </div>
        )}
      </>
    )
  }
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
