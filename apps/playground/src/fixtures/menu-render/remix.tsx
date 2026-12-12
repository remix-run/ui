import { createRoot, type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"

type Menu = ReturnType<typeof createMenu>

const renders = { watched: 0, plain: 0 }

function WatchedItem(handle: Handle<{ menu: Menu }>) {
  const { menu } = handle.props
  menu.on(handle, {
    highlight({ previous, current }) {
      if (previous === "watched" || current === "watched") {
        handle.update()
      }
    },
  })
  return () => {
    renders.watched++
    return (
      <div class="item" mix={menu.mix.item("watched")}>
        {menu.item("watched").highlighted ? "→ " : ""}Watched
      </div>
    )
  }
}

function PlainItem(handle: Handle<{ menu: Menu }>) {
  return () => {
    renders.plain++
    return (
      <div class="item" mix={handle.props.menu.mix.item("plain")}>
        Plain
      </div>
    )
  }
}

function PinnedItem(handle: Handle<{ menu: Menu }>) {
  const { menu } = handle.props
  menu.on(handle, { change: () => handle.update() })
  return () => (
    <div
      class={`item ${menu.checkboxItem("pinned").checked ? "is-checked" : "is-unchecked"}`}
      mix={menu.mix.checkboxItem("pinned")}
    >
      Pinned
    </div>
  )
}

function Fixture(handle: Handle) {
  let action = ""
  const menu = createMenu(handle, {
    onPresent: () => handle.update(),
    onAction(value) {
      action = value
      handle.update()
    },
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <button mix={menu.mix.trigger()}>File</button>
      {menu.content.present ? (
        <div class="popup" mix={menu.mix.content()}>
          <a href="#docs" class="item" mix={menu.mix.item("docs")}>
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
