import { createRoot, type Handle } from "remix/component"
import { createSelect } from "@ui-sdk/remix/select"
import {
  countRender,
  perfItems,
  perfSize,
  mountWhenAsked,
} from "tests/fixtures/perf.ts"
import { trackRender } from "../../remix-perf"

const items = perfItems(perfSize())
type Select = ReturnType<typeof createSelect<string>>
type PerfItem = (typeof items)[number]

function WatchedItem(handle: Handle<{ list: Select; item: PerfItem }>) {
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

function Value(handle: Handle<{ list: Select }>) {
  const value = handle.props.list.value()
  value.subscribe(handle)

  return () => <span mix={value}>{value.state.label}</span>
}

function Fixture(handle: Handle) {
  const list = createSelect(
    { id: handle.id, signal: handle.signal },
    {
      defaultValue: items[0].value,
    }
  )
  list.api.internal.learnLabels((keys) =>
    items.filter((item) => keys.has(list.api.internal.keyOf(item.value)))
  )
  const content = list.content()
  content.subscribe(handle, "present")

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button aria-label="Pick" class="trigger" mix={list.trigger()}>
        <Value list={list} />
      </button>
      {content.present && (
        <div class="popup list-popup" mix={content}>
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
      )}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}
export { mount }
