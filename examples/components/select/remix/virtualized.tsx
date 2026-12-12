import { on, ref, type Handle } from "@remix-run/component"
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
  const field = createField(handle)
  let scroller: HTMLDivElement | undefined
  let scrollTop = 0
  const scrollerRef = ref((element: HTMLDivElement) => {
    scroller = element
  })
  const select = createSelect(handle, {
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
    onChange: () => handle.update(),
  })

  return () => {
    const items = select.list.items as typeof manyItems
    const { start, end } = visibleRows(scrollTop, height, items.length, row)
    return (
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Item</label>
        <button mix={[field.mix.control(), select.mix.trigger()]}>
          <span mix={select.mix.value()}>
            {select.value.label || "Select an item"}
          </span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content.present && (
          <div mix={select.mix.content()}>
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
              <div mix={select.mix.list()}>
                <div style={{ height: items.length * row }}>
                  {items.slice(start, end).map((item, offset) => (
                    <div
                      key={item.value}
                      style={{ top: (start + offset) * row, height: row }}
                      mix={select.mix.item({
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
        )}
      </div>
    )
  }
}

export { Example }
