import { on, ref, type Handle } from "@remix-run/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const manyItems = Array.from({ length: 10_000 }, (_, index) => ({
  value: `item-${index + 1}`,
  label: `Item ${index + 1}`,
}))

function visibleRows(
  scrollTop: number,
  height: number,
  count: number,
  row: number
) {
  const start = Math.max(0, Math.floor(scrollTop / row) - 4)
  const end = Math.min(count, Math.ceil((scrollTop + height) / row) + 4)
  return { start, end }
}

function scrollForRow(
  index: number,
  scrollTop: number,
  height: number,
  row: number
) {
  const top = index * row
  if (top < scrollTop) {
    return top
  }
  if (top + row > scrollTop + height) {
    return top + row - height
  }
  return scrollTop
}

const row = 32
const height = 288

function Example(handle: Handle) {
  let scroller: HTMLDivElement | undefined
  let scrollTop = 0
  const combobox = createCombobox(handle, {
    items: manyItems,
    onHighlight(_, { index }) {
      if (scroller && index >= 0) {
        scroller.scrollTop = scrollForRow(
          index,
          scroller.scrollTop,
          scroller.clientHeight,
          row
        )
      }
    },
    onChange: () => handle.update(),
  })

  return () => {
    const items = combobox.list.items as typeof manyItems
    const { start, end } = visibleRows(scrollTop, height, items.length, row)
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.mix.label()}>Item</label>
          <div data-slot="row">
            <input
              placeholder="Search 10,000 items…"
              mix={combobox.mix.input()}
            />
            <button aria-label="Show items" mix={combobox.mix.trigger()}>
              <Icon icon={ChevronDown} />
            </button>
          </div>
        </div>
        {combobox.content.present && (
          <div mix={combobox.mix.content()}>
            <div mix={combobox.mix.empty()}>No items found.</div>
            <div
              mix={[
                ref((node) => {
                  scroller = node
                }),
                on("scroll", (event) => {
                  scrollTop = event.currentTarget.scrollTop
                  handle.update()
                }),
              ]}
            >
              <div mix={combobox.mix.list()}>
                <div style={{ height: items.length * row }}>
                  {items.slice(start, end).map((item, offset) => {
                    const index = start + offset
                    return (
                      <div
                        key={item.value}
                        mix={combobox.mix.item({
                          value: item.value,
                          label: item.label,
                          index,
                        })}
                        style={{ top: index * row, height: row }}
                      >
                        {item.label}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    )
  }
}

export { Example }
