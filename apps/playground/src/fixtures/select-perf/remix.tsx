import { createRoot, type Handle } from "@remix-run/component"
import { usePart } from "@ui-sdk/remix/primitive"
import { createSelect } from "@ui-sdk/remix/select"
import {
  countRender,
  perfItems,
  perfSize,
  mountWhenAsked,
} from "tests/fixtures/perf.ts"
import { trackRender } from "../../remix-perf"

const items = perfItems(perfSize())
type Select = ReturnType<typeof createSelect>
type PerfItem = (typeof items)[number]

function WatchedItem(handle: Handle<{ list: Select; item: PerfItem }>) {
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

function Value(handle: Handle<{ list: Select }>) {
  const { list } = handle.props
  let label = list.value.label
  list.on(handle, {
    change() {
      if (label !== list.value.label) {
        label = list.value.label
        handle.update()
      }
    },
  })
  return () => <span mix={list.mix.value()}>{label}</span>
}

function Fixture(handle: Handle) {
  const list = createSelect(handle, {
    defaultValue: items[0].value,
  })
  let present = list.content.present
  list.on(handle, {
    present() {
      if (present !== list.content.present) {
        present = list.content.present
        handle.update()
      }
    },
  })
  list.api.internal.learnLabels((keys) =>
    items.filter((item) => keys.has(list.api.internal.keyOf(item.value)))
  )
  return () => (
    <div class="fixture">
      <button>Before</button>
      <button aria-label="Pick" class="trigger" mix={list.mix.trigger()}>
        <Value list={list} />
      </button>
      {present && (
        <div class="popup list-popup" mix={list.mix.content()}>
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
      )}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}
export { mount }
