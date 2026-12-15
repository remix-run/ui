import { createRoot, type Handle } from "remix/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { countRender, perfItems, perfSize } from "tests/fixtures/perf.ts"
import { trackRender } from "../../remix-perf"

const items = perfItems(perfSize())
type Combobox = ReturnType<typeof createCombobox<string>>
type PerfItem = (typeof items)[number]

function WatchedItem(handle: Handle<{ list: Combobox; item: PerfItem }>) {
  const { list } = handle.props
  const { value } = handle.props.item
  list.item(value).subscribe(handle)

  return () => {
    const { label } = handle.props.item
    const item = list.item(value, { label })
    countRender("watched")
    return (
      <div class="item" mix={item}>
        {item.state.highlighted ? "→ " : ""}
        {label}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const list = createCombobox<string>({ id: handle.id, signal: handle.signal })

  const content = list.content()
  content.subscribe(handle)

  return () => (
    <div class="fixture">
      <button>Before</button>
      <input aria-label="Search" class="input" mix={list.input()} />
      {content.present && (
        <div class="popup list-popup" mix={content}>
          <div mix={list.list()}>
            {items.map((entry, index) =>
              index % 2 ? (
                <WatchedItem key={entry.value} list={list} item={entry} />
              ) : (
                <div
                  key={entry.value}
                  class="item"
                  mix={[
                    list.item(entry.value, { label: entry.label }),
                    trackRender("plain"),
                  ]}
                >
                  {entry.label}
                </div>
              )
            )}
          </div>
        </div>
      )}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}
export { mount }
