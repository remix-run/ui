import { createRoot, type Handle } from "@remix-run/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { usePart } from "@ui-sdk/remix/primitive"
import { countRender, perfItems, perfSize } from "tests/fixtures/perf.ts"
import { trackRender } from "../../remix-perf"

const items = perfItems(perfSize())
type Combobox = ReturnType<typeof createCombobox>
type PerfItem = (typeof items)[number]

function WatchedItem(handle: Handle<{ list: Combobox; item: PerfItem }>) {
  const { list, item } = handle.props
  const entry = usePart(
    handle,
    list,
    "item",
    item,
    (state) => state.highlighted
  )

  return () => {
    countRender("watched")
    return (
      <div class="item" mix={entry.mix}>
        {entry.value ? "→ " : ""}
        {item.label}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const list = createCombobox(handle, { onPresent: () => handle.update() })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <input aria-label="Search" class="input" mix={list.mix.input()} />
      {list.content.present && (
        <div class="popup list-popup" mix={list.mix.content()}>
          <div mix={list.mix.list()}>
            {items.map((entry, index) =>
              index % 2 ? (
                <WatchedItem key={entry.value} list={list} item={entry} />
              ) : (
                <div
                  key={entry.value}
                  class="item"
                  mix={[
                    list.mix.item(entry.value, { label: entry.label }),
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
