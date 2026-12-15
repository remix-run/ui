import { on, ref, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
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
  const scope = { id: handle.id, signal: handle.signal }
  const field = createField(scope)
  let scroller: HTMLDivElement | undefined
  let scrollTop = 0
  const scrollerRef = ref((element: HTMLDivElement) => {
    scroller = element
    element.scrollTop = scrollTop
  })
  const select = createSelect(scope, {
    items: manyItems,
    placeholder: "Select an item",
    onHighlight(_value, { index }) {
      if (scroller && index >= 0) {
        scroller.scrollTop = scrollForRow(
          index,
          scroller.scrollTop,
          scroller.clientHeight,
          row
        )
      }
    },
  })

  const list = select.list()
  const label = select.value()
  list.subscribe(handle)
  label.subscribe(handle)

  return () => {
    const items = list.state.items
    const { start, end } = visibleRows(scrollTop, height, items.length, row)
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Item</label>
          <button mix={select.trigger()}>
            <span mix={label}>{label.state.label || "Select an item"}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            <div
              style={{ height }}
              mix={[
                scrollerRef,
                on<HTMLDivElement, "scroll">("scroll", (event) => {
                  scrollTop = event.currentTarget.scrollTop
                  handle.update()
                }),
              ]}
            >
              <div mix={list}>
                <div style={{ height: items.length * row }}>
                  {items.slice(start, end).map((item, offset) => (
                    <div
                      key={item.value}
                      style={{ top: (start + offset) * row, height: row }}
                      mix={select.item({
                        value: item.value,
                        label: item.label,
                        index: start + offset,
                      })}
                    >
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
