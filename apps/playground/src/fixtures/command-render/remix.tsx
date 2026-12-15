import { createRoot, type Handle } from "remix/component"
import { createCommand } from "@ui-sdk/remix/command"
import { commandFixture as f } from "tests/fixtures/command.ts"

function Item(
  handle: Handle<{
    command: ReturnType<typeof createCommand>
    item: { value: string; label: string }
  }>
) {
  const { command } = handle.props
  const { value } = handle.props.item
  command.item(value).subscribe(handle)

  return () => {
    const { label } = handle.props.item
    const item = command.item(value, { label })
    return (
      <div
        class={item.state.highlighted ? "item is-highlighted" : "item"}
        mix={item}
      >
        {label}
        {item.state.highlighted ? " ←" : ""}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  const command = createCommand(
    { id: handle.id, signal: handle.signal },
    {
      onAction(value) {
        action = `action:${value}`
        handle.update()
      },
    }
  )
  const root = command.root()
  root.subscribe(handle)

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div
        class={`command ${root.state.page ? "is-paged" : "is-first"}`}
        mix={root}
      >
        <input class="input" aria-label={f.input} mix={command.input()} />
        <div class="command-list" mix={command.list()}>
          <a href="#docs" class="item" mix={command.item("docs")}>
            Docs
          </a>
          {f.groups[0].items.slice(0, 2).map((item) => (
            <Item key={item.value} command={command} item={item} />
          ))}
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
