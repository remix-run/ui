import { createRoot, type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import {
  menuArrowContentOptions,
  menuArrowFixture,
  menuArrowOptions,
} from "tests/fixtures/menu-arrow.ts"

function Fixture(handle: Handle) {
  const contentOpts = menuArrowContentOptions()
  const menu = createMenu(handle, menuArrowOptions())

  return () => {
    const menuContent = menu.content(contentOpts)
    const menuArrow = menu.arrow()
    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={menu.trigger()}>{menuArrowFixture.trigger}</button>
        {menuContent.present ? (
          <div class="popup" mix={menuContent}>
            {menuArrow.present ? <div class="arrow" mix={menuArrow} /> : null}
            {menuArrowFixture.items.map((item) => (
              <div key={item} class="item" mix={menu.item(item)}>
                {item}
              </div>
            ))}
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

export { Fixture, mount }
