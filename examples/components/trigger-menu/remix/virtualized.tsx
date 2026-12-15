import { on, ref, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"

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
  const scope = { id: handle.id, signal: handle.signal }
  const field = createField(scope)
  const menu = createTriggerMenu(scope, {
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
  })
  const scrollRef = ref((node: HTMLDivElement) => {
    scroller = node
  })

  const content = menu.content()
  content.subscribe(handle)

  return () => (
    <>
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Message</label>
          <textarea placeholder="Type # to link an issue…" mix={menu.input()} />
        </field.Context>
      </div>
      <div mix={content}>
        <div
          mix={[
            scrollRef,
            on("scroll", (event) => {
              scrollTop = event.currentTarget.scrollTop
              handle.update()
            }),
          ]}
        >
          <div mix={menu.list()}>
            {(() => {
              const items = content.state.items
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
                      mix={menu.item({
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
    </>
  )
}

export { Example }
