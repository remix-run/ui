import { on, ref, type Handle } from "@remix-run/component"
import { createCommand } from "@ui-sdk/remix/command"

const commands = Array.from({ length: 10_000 }, (_, index) => ({
  value: `command-${index + 1}`,
  label: `Command ${index + 1}`,
}))

const row = 32
const height = 256

function Example(handle: Handle) {
  let scroller: HTMLDivElement | undefined
  let scrollTop = 0
  const command = createCommand(handle, {
    items: commands,
    onValueChange(_, { index }) {
      if (!scroller || index < 0) {
        return
      }
      const top = index * row
      if (top < scroller.scrollTop) {
        scroller.scrollTop = top
      } else if (top + row > scroller.scrollTop + scroller.clientHeight) {
        scroller.scrollTop = top + row - scroller.clientHeight
      }
    },
    onChange: () => handle.update(),
  })

  return () => {
    const items = command.list.items as typeof commands
    const start = Math.max(0, Math.floor(scrollTop / row) - 4)
    const end = Math.min(
      items.length,
      Math.ceil((scrollTop + height) / row) + 4
    )
    return (
      <div mix={command.mix.root()}>
        <input
          aria-label="Search 10,000 commands"
          placeholder="Search 10,000 commands…"
          mix={command.mix.input()}
        />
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
          <div mix={command.mix.list()}>
            <div style={{ height: items.length * row }}>
              {items.slice(start, end).map((item, offset) => (
                <div
                  key={item.value}
                  mix={command.mix.item({
                    value: item.value,
                    label: item.label,
                    index: start + offset,
                  })}
                  style={{ top: (start + offset) * row }}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
