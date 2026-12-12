import { placePopup } from "../remix-popup"
import { createRoot, type Handle } from "@remix-run/component"
import {
  createNavigationMenu,
  type NavigationMenuApi,
} from "@ui-sdk/remix/navigation-menu"
import {
  navigationMenuAction,
  navigationMenuFixture as fixture,
  navigationMenuLayout,
  navigationMenuOptions,
} from "tests/fixtures/navigation-menu.ts"
import { indicatorOptions } from "tests/fixtures/page.ts"

function Nested(
  handle: Handle<{ parentApi: NavigationMenuApi; parentItem: string }>
) {
  const nested = fixture.nested
  const menu = createNavigationMenu(handle, {
    orientation: "vertical",
    parent: {
      api: handle.props.parentApi,
      item: handle.props.parentItem,
    },
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={menu.mix.root()}>
      <ul class="nav-list vertical" mix={menu.mix.list()}>
        <li mix={menu.mix.item(nested.value)}>
          <button
            class="nav-trigger"
            mix={menu.mix.trigger({ value: nested.value })}
          >
            {nested.trigger}
          </button>
          {menu.content({ value: nested.value }).present ? (
            <div
              class="nav-content narrow"
              mix={menu.mix.content({ value: nested.value })}
            >
              <ul>
                {nested.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} mix={menu.mix.link()}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </li>
      </ul>
    </div>
  )
}

function Fixture(handle: Handle) {
  let action = ""
  const options = navigationMenuOptions()
  const layout = navigationMenuLayout()
  const menu = createNavigationMenu(handle, {
    ...options,
    onValueChange: (value, { reason }) => {
      action = navigationMenuAction(value, reason)
      handle.update()
    },
    onChange: () => handle.update(),
  })

  const contentPropsFor = (value: string) => ({
    value,
    keepMounted: layout.keepMounted,
    hiddenUntilFound: layout.hiddenUntilFound,
    ...layout.placement,
  })

  const renderContent = (
    item: (typeof fixture.items)[number],
    index: number
  ) => (
    <div
      key={item.value}
      class={index === 0 ? "nav-content" : "nav-content narrow"}
      mix={menu.mix.content(contentPropsFor(item.value))}
    >
      <ul>
        {item.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} mix={menu.mix.link()}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      {index === 1 && layout.nested ? (
        <Nested parentApi={menu.api} parentItem={item.value} />
      ) : null}
    </div>
  )

  return () => {
    const showViewport = layout.viewport && menu.viewport.present
    return (
      <div class="fixture">
        <button>Before</button>
        <nav aria-label={fixture.label} class="nav-menu" mix={menu.mix.root()}>
          <ul
            class={
              options.orientation === "vertical"
                ? "nav-list vertical"
                : "nav-list"
            }
            mix={menu.mix.list()}
          >
            {fixture.items.map((item, index) => {
              const cProps = contentPropsFor(item.value)
              const inVp =
                showViewport && menu.api.internal.inViewport(item.value)
              return (
                <li key={item.value} mix={menu.mix.item(item.value)}>
                  <button
                    class="nav-trigger"
                    mix={menu.mix.trigger({ value: item.value })}
                  >
                    {item.trigger}
                  </button>
                  {!inVp && menu.content(cProps).present
                    ? placePopup(options.container, renderContent(item, index))
                    : null}
                </li>
              )
            })}
            <li mix={menu.mix.item("nav-link-item")}>
              <a
                class="nav-link"
                href={fixture.link.href}
                mix={menu.mix.link({ current: true })}
              >
                {fixture.link.label}
              </a>
            </li>
          </ul>
          <div
            class="nav-indicator"
            mix={menu.mix.indicator(indicatorOptions())}
          />
          {showViewport
            ? placePopup(
                options.container,
                <div
                  class="nav-viewport"
                  mix={menu.mix.viewport(layout.placement)}
                >
                  {fixture.items.map((item, index) =>
                    menu.content(contentPropsFor(item.value)).present &&
                    menu.api.internal.inViewport(item.value)
                      ? renderContent(item, index)
                      : null
                  )}
                </div>
              )
            : null}
        </nav>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
