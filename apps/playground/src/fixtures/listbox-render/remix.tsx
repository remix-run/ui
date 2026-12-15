import { createRoot, type Handle } from "remix/component"
import { createListbox } from "@ui-sdk/remix/listbox"
import { listboxAction, listboxFixture as f } from "tests/fixtures/listbox.ts"

const renders: Record<string, number> = {}

function Option(
  handle: Handle<{
    list: ReturnType<typeof createListbox<string>>
    item: { value: string; label: string }
  }>
) {
  return () => {
    const { list, item } = handle.props
    renders[item.label] = (renders[item.label] ?? 0) + 1
    return (
      <li class="item" mix={list.item(item.value)}>
        {item.label}
      </li>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  const list = createListbox(
    { id: handle.id, signal: handle.signal },
    {
      activation: "manual",
      onValueChange(value) {
        action = listboxAction(value)
        handle.update()
      },
    }
  )
  const star = list.item("star")
  return () => (
    <div class="fixture">
      <button>Before</button>
      <ul class="listbox" aria-label={f.label} mix={list.root()}>
        <a class="item" href="#docs" mix={list.item("docs")}>
          Docs
        </a>
        <li
          class={`item ${star.state.selected ? "is-selected" : "is-unselected"}`}
          mix={star}
        >
          {star.state.selected ? "★" : "☆"} Star
        </li>
        {f.items.slice(0, 3).map((item) => (
          <Option key={item.value} list={list} item={item} />
        ))}
      </ul>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  Object.assign(window, { __renders: renders })
  createRoot(root).render(<Fixture />)
}

export { mount }
