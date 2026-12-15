import { createRoot, on, ref, type Handle } from "remix/component"
import { createCommand } from "@ui-sdk/remix/command"
import { longItems, scrollForRow, visibleRows } from "tests/fixtures/select.ts"

const items = longItems()
const row = 32
const height = 240

function Fixture(handle: Handle) {
  let scroller: HTMLDivElement | undefined
  let scrollTop = 0

  const command = createCommand(
    { id: handle.id, signal: handle.signal },
    {
      items,
      onValueChange: (_value, { index }) => {
        if (scroller && index >= 0) {
          scroller.scrollTop = scrollForRow(
            index,
            scroller.scrollTop,
            height,
            row
          )
        }
      },
    }
  )

  const list = command.list()
  list.subscribe(handle)

  return () => {
    const visible = list.state.items as { value: string; label: string }[]
    const { start, end } = visibleRows(scrollTop, height, visible.length, row)
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="command" mix={command.root()}>
          <input
            class="input"
            aria-label="Search items"
            mix={command.input()}
          />
          <div
            class="long-list"
            style={{ height: `${height}px` }}
            mix={[
              ref((node: HTMLDivElement) => {
                scroller = node
              }),
              on("scroll", (event) => {
                scrollTop = (event.currentTarget as HTMLDivElement).scrollTop
                handle.update()
              }),
            ]}
          >
            <div
              style={{
                position: "relative",
                maxHeight: "none",
                overflow: "visible",
              }}
              mix={list}
            >
              <div
                style={{
                  height: `${visible.length * row}px`,
                  position: "relative",
                }}
              >
                {visible.slice(start, end).map((item, offset) => (
                  <div
                    key={item.value}
                    class="item"
                    style={{
                      position: "absolute",
                      top: `${(start + offset) * row}px`,
                      height: `${row}px`,
                      left: "0",
                      right: "0",
                    }}
                    mix={command.item(item.value, {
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
        <button>After</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
