import { createMixin, createRoot, type Handle } from "@remix-run/component"
import { createMenu } from "../src/menu.ts"
import { countRender, perfItems, perfSize } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())

type Menu = ReturnType<typeof createMenu>
type PerfItem = (typeof items)[number]

const trackRender = createMixin<HTMLElement, [kind: string]>((handle) => {
  return (kind) => {
    countRender(kind)
    return handle.element
  }
})

function WatchedItem(handle: Handle<{ menu: Menu; item: PerfItem }>) {
  const { menu, item } = handle.props
  const entry = menu.item(item.value)
  menu.on(handle, {
    highlight({ previous, current }) {
      if (previous === item.value || current === item.value) {
        handle.update()
      }
    },
  })

  return () => {
    countRender("watched")
    return (
      <div class="item" mix={menu.mix.item(item.value)}>
        {entry.highlighted ? "→ " : ""}
        {item.label}
      </div>
    )
  }
}

function CheckboxIndicator(handle: Handle<{ menu: Menu; itemKey: string }>) {
  const { menu, itemKey } = handle.props
  const indicator = menu.itemIndicator({ item: "checkbox-item", itemKey })
  let shown = indicator.present
  menu.on(handle, {
    change() {
      const next = indicator.present
      if (next !== shown) {
        shown = next
        handle.update()
      }
    },
  })

  return () => {
    shown = indicator.present
    return shown ? (
      <span mix={menu.mix.itemIndicator({ item: "checkbox-item", itemKey })}>
        ✓
      </span>
    ) : null
  }
}

function Fixture(handle: Handle) {
  const menu = createMenu(handle, { onPresent: () => handle.update() })
  const { trigger, content, item, checkboxItem } = menu.mix

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button mix={trigger()}>File</button>
      {menu.open ? (
        <div
          class="popup"
          style={{ maxHeight: 320, overflow: "auto" }}
          mix={content()}
        >
          {items.map((entry, index) =>
            index % 2 ? (
              <WatchedItem key={entry.value} menu={menu} item={entry} />
            ) : (
              <div
                key={entry.value}
                class="item"
                mix={[item(entry.value), trackRender("plain")]}
              >
                {entry.label}
              </div>
            )
          )}
          <div
            class="item"
            mix={[checkboxItem("wrap"), trackRender("checkbox")]}
          >
            <CheckboxIndicator menu={menu} itemKey="wrap" />
            Wrap lines
          </div>
        </div>
      ) : null}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
