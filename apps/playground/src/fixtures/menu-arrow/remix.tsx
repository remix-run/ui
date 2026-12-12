import { createRoot, type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import {
  menuArrowContentOptions,
  menuArrowFixture,
  menuArrowOptions,
} from "tests/fixtures/menu-arrow.ts"

function Fixture(handle: Handle) {
  const contentOpts = menuArrowContentOptions()
  const menu = createMenu(handle, {
    ...menuArrowOptions(),
    onPresent: () => handle.update(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button mix={menu.mix.trigger()}>{menuArrowFixture.trigger}</button>
      {menu.open ? (
        <div class="popup" mix={menu.mix.content(contentOpts)}>
          {menu.arrow.present ? (
            <div class="arrow" mix={menu.mix.arrow()} />
          ) : null}
          {menuArrowFixture.items.map((item) => (
            <div key={item} class="item" mix={menu.mix.item(item)}>
              {item}
            </div>
          ))}
        </div>
      ) : null}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
