import { createRoot, type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"

type Menu = ReturnType<typeof createMenu>

const renders = { watched: 0, plain: 0 }

function WatchedItem(handle: Handle<{ menu: Menu }>) {
  const item = handle.props.menu.item("watched")
  item.subscribe(handle)

  return () => {
    renders.watched++
    return (
      <div class="item" mix={item}>
        {item.state.highlighted ? "→ " : ""}Watched
      </div>
    )
  }
}

function PlainItem(handle: Handle<{ menu: Menu }>) {
  return () => {
    renders.plain++
    return (
      <div class="item" mix={handle.props.menu.item("plain")}>
        Plain
      </div>
    )
  }
}

function PinnedItem(handle: Handle<{ menu: Menu }>) {
  const item = handle.props.menu.checkboxItem("pinned")
  item.subscribe(handle)

  return () => (
    <div
      class={`item ${item.state.checked ? "is-checked" : "is-unchecked"}`}
      mix={item}
    >
      Pinned
    </div>
  )
}

function Fixture(handle: Handle) {
  let action = ""
  const menu = createMenu(
    { id: handle.id, signal: handle.signal },
    {
      onAction(value) {
        action = value
        handle.update()
      },
    }
  )
  const content = menu.content()
  content.subscribe(handle)

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button mix={menu.trigger()}>File</button>
      {content.present ? (
        <div class="popup" mix={content}>
          <a href="#docs" class="item" mix={menu.item("docs")}>
            Docs
          </a>
          <WatchedItem menu={menu} />
          <PlainItem menu={menu} />
          <PinnedItem menu={menu} />
        </div>
      ) : null}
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
