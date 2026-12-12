import { createRoot, type Handle } from "@remix-run/component"
import { createListbox } from "@ui-sdk/remix/listbox"
import { listboxAction, listboxFixture as f } from "tests/fixtures/listbox.ts"

const renders: Record<string, number> = {}

function Option(
  handle: Handle<{
    list: ReturnType<typeof createListbox>
    item: { value: string; label: string }
  }>
) {
  return () => {
    const { list, item } = handle.props
    renders[item.label] = (renders[item.label] ?? 0) + 1
    return (
      <li class="item" mix={list.mix.item(item.value)}>
        {item.label}
      </li>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  const list = createListbox(handle, {
    activation: "manual",
    onValueChange(value) {
      action = listboxAction(value)
      handle.update()
    },
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <ul class="listbox" aria-label={f.label} mix={list.mix.root()}>
        <a class="item" href="#docs" mix={list.mix.item("docs")}>
          Docs
        </a>
        <li
          class={`item ${list.item("star").selected ? "is-selected" : "is-unselected"}`}
          mix={list.mix.item("star")}
        >
          {list.item("star").selected ? "★" : "☆"} Star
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
