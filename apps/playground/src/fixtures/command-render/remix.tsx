import { createRoot, type Handle } from "@remix-run/component"
import { createCommand } from "@ui-sdk/remix/command"
import { commandFixture as f } from "tests/fixtures/command.ts"

function Item(
  handle: Handle<{
    command: ReturnType<typeof createCommand>
    item: { value: string; label: string }
    highlighted: boolean
  }>
) {
  return () => {
    const { command, item, highlighted } = handle.props
    return (
      <div
        class={highlighted ? "item is-highlighted" : "item"}
        mix={command.mix.item(item.value, { label: item.label })}
      >
        {item.label}
        {highlighted ? " ←" : ""}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  const command = createCommand(handle, {
    onChange: () => handle.update(),
    onAction(value) {
      action = `action:${value}`
      handle.update()
    },
  })
  command.on(handle, { highlight: () => handle.update() })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div
        class={`command ${command.root.page ? "is-paged" : "is-first"}`}
        mix={command.mix.root()}
      >
        <input class="input" aria-label={f.input} mix={command.mix.input()} />
        <div class="command-list" mix={command.mix.list()}>
          <a href="#docs" class="item" mix={command.mix.item("docs")}>
            Docs
          </a>
          {f.groups[0].items.slice(0, 2).map((item) => {
            const { highlighted } = command.item(item.value)
            return (
              <Item
                key={item.value}
                command={command}
                item={item}
                highlighted={highlighted}
              />
            )
          })}
        </div>
      </div>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
