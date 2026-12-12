import { createRoot, type Handle } from "@remix-run/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"
import {
  countRender,
  mountWhenAsked,
  perfItems,
  perfSize,
} from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())
const scrollbar = { id: "vertical", orientation: "vertical" as const }

function Item(handle: Handle<{ label: string }>) {
  return () => {
    countRender("item")
    return <p class="scroll-area-item">{handle.props.label}</p>
  }
}

function Fixture(handle: Handle) {
  const area = createScrollArea(handle, { type: "always" })
  return () => {
    countRender("content")
    countRender("thumb")
    return (
      <div class="fixture scroll-fixture">
        <button>Before</button>
        <div class="scroll-area" mix={area.mix.root()}>
          <div
            class="scroll-area-viewport"
            role="region"
            aria-label="Items"
            mix={area.mix.viewport()}
          >
            <div mix={area.mix.content()}>
              {items.map(({ value, label }) => (
                <Item key={value} label={label} />
              ))}
            </div>
          </div>
          <div
            class="scroll-area-scrollbar"
            mix={area.mix.scrollbar(scrollbar)}
          >
            <div class="scroll-area-thumb" mix={area.mix.thumb(scrollbar)} />
          </div>
        </div>
        <button>After</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}

export { mount }
