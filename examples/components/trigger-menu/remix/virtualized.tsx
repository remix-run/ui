import { on, ref, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTriggerMenu,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"

const issues = Array.from({ length: 10_000 }, (_, index) => ({
  value: `issue-${index + 1}`,
  label: `Issue ${index + 1}`,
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
const height = 256

function Example(handle: Handle) {
  let scroller: HTMLDivElement | undefined
  let scrollTop = 0
  const field = createField(handle)
  const menu = createTriggerMenu(handle, {
    triggers: [{ char: "#", items: issues }],
    onOpenChange(open) {
      if (open) {
        scrollTop = 0
      }
    },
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
  const scrollRef = ref((node: HTMLDivElement) => {
    scroller = node
  })

  return () => (
    <>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Message</label>
        <textarea
          placeholder="Type # to link an issue…"
          mix={[field.mix.control(), menu.mix.input()]}
        />
      </div>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div
            mix={[
              scrollRef,
              on("scroll", (event) => {
                scrollTop = event.currentTarget.scrollTop
                handle.update()
              }),
            ]}
          >
            <div mix={menu.mix.list()}>
              {(() => {
                const items = menu.content.items as TriggerMenuDataItem[]
                const { start, end } = visibleRows(
                  scrollTop,
                  height,
                  items.length,
                  row
                )
                return (
                  <div style={{ height: items.length * row }}>
                    {items.slice(start, end).map((item, offset) => (
                      <div
                        key={item.value}
                        mix={menu.mix.item({
                          value: item.value,
                          label: item.label,
                          index: start + offset,
                        })}
                        style={{ top: (start + offset) * row, height: row }}
                      >
                        {item.label}
                      </div>
                    ))}
                  </div>
                )
              })()}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
