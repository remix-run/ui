import { createRoot, on, ref, type Handle } from "remix/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { longItems, scrollForRow, visibleRows } from "tests/fixtures/select.ts"

const items = longItems()
const row = 32
const height = 240

function Fixture(handle: Handle) {
  let scroller: HTMLDivElement | undefined
  let scrollTop = 0

  const scrollerRef = ref((element: HTMLDivElement) => {
    scroller = element
    element.scrollTop = scrollTop
  })
  const combobox = createCombobox(
    { id: handle.id, signal: handle.signal },
    {
      items,
      onHighlight: (_value, { index }) => {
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

  const list = combobox.list()
  list.subscribe(handle)
  const content = combobox.content()
  content.subscribe(handle)

  return () => {
    const visible = list.state.items as { value: string; label: string }[]
    const { start, end } = visibleRows(scrollTop, height, visible.length, row)
    return (
      <div class="fixture">
        <button>Before</button>
        <label class="label" mix={combobox.label()}>
          Item
        </label>
        <input class="input" mix={combobox.input()} />
        {content.present ? (
          <div class="popup" mix={content}>
            <div
              class="long-list"
              style={{ height: `${height}px` }}
              mix={[
                scrollerRef,
                on("scroll", (event) => {
                  scrollTop = (event.currentTarget as HTMLDivElement).scrollTop
                  handle.update()
                }),
              ]}
            >
              <div style={{ position: "relative", height: "auto" }} mix={list}>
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
                      mix={combobox.item(item.value, {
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
        ) : null}
        <button>After</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
