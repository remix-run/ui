import { createRoot, type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { countRender, perfItems, perfSize } from "tests/fixtures/perf.ts"
import { trackRender } from "../../remix-perf"

const items = perfItems(perfSize())

type Menu = ReturnType<typeof createMenu>
type PerfItem = (typeof items)[number]

function WatchedItem(handle: Handle<{ menu: Menu; item: PerfItem }>) {
  const { menu, item } = handle.props
  const entry = menu.item(item.value)
  entry.subscribe(handle)

  return () => {
    countRender("watched")
    return (
      <div class="item" mix={entry}>
        {entry.state.highlighted ? "→ " : ""}
        {handle.props.item.label}
      </div>
    )
  }
}

function WrapLines(handle: Handle<{ menu: Menu }>) {
  const item = handle.props.menu.checkboxItem("wrap")
  item.subscribe(handle)

  return () => (
    <div class="item" mix={[item, trackRender("checkbox")]}>
      {item.state.checked && <span mix={item.indicator()}>✓</span>}
      Wrap lines
    </div>
  )
}

function Fixture(handle: Handle) {
  const menu = createMenu({ id: handle.id, signal: handle.signal })
  const { trigger, item } = menu
  const content = menu.content()
  content.subscribe(handle)

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button mix={trigger()}>File</button>
      {content.present ? (
        <div
          class="popup"
          style={{ maxHeight: 320, overflow: "auto" }}
          mix={content}
        >
          {items.map((entry, index) =>
            index % 2 ? (
              <WatchedItem key={entry.value} menu={menu} item={entry} />
            ) : (
              <div
                key={entry.value}
                class="item"
                mix={[item(entry.value), trackRender("plain")]}
              >
                {entry.label}
              </div>
            )
          )}
          <WrapLines menu={menu} />
        </div>
      ) : null}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
