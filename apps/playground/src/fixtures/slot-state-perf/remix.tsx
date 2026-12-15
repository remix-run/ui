import { createRoot, on, type Handle } from "remix/component"
import { menu } from "@ui-sdk/core/menu"
import { bindPrimitive, type PrimitiveBehavior } from "@ui-sdk/remix/primitive"
import { countSubscriptions, perfItems, perfSize } from "tests/fixtures/perf.ts"

const createMenu = bindPrimitive(menu)
const items = perfItems(perfSize())

function Item(
  handle: Handle<{
    menu: PrimitiveBehavior<typeof menu>
    value: string
    label: string
  }>
) {
  const { menu, value } = handle.props
  const item = menu.item(value)
  item.subscribe(handle)

  return () => (
    <div mix={item}>
      {item.state.highlighted ? "→ " : ""}
      {handle.props.label}
    </div>
  )
}

function Fixture(handle: Handle) {
  let renders = 0
  const behavior = createMenu({ id: handle.id, signal: handle.signal })
  countSubscriptions(behavior.instance)

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button
        mix={on("click", () => {
          renders++
          handle.update()
        })}
      >
        Render again
      </button>
      <output aria-label="Renders">{renders}</output>
      <div role="menu" aria-label="Items">
        {items.map(({ value, label }) => (
          <Item key={value} menu={behavior} value={value} label={label} />
        ))}
      </div>
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
