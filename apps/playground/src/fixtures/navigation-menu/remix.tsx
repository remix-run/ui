import { placePopup } from "../remix-popup"
import { createRoot, type Handle } from "remix/component"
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
  })

  return () => {
    const section = menu.item(nested.value)
    const menuContent = section.content()
    return (
      <div mix={menu.root()}>
        <ul class="nav-list vertical" mix={menu.list()}>
          <li mix={section}>
            <button class="nav-trigger" mix={section.trigger()}>
              {nested.trigger}
            </button>
            {menuContent.present ? (
              <div class="nav-content narrow" mix={menuContent}>
                <ul>
                  {nested.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} mix={menu.link()}>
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
  })

  const contentProps = {
    keepMounted: layout.keepMounted,
    hiddenUntilFound: layout.hiddenUntilFound,
    ...layout.placement,
  }

  const renderContent = (
    item: (typeof fixture.items)[number],
    index: number,
    content: ReturnType<typeof menu.content>
  ) => (
    <div
      key={item.value}
      class={index === 0 ? "nav-content" : "nav-content narrow"}
      mix={content}
    >
      <ul>
        {item.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} mix={menu.link()}>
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
    const menuViewport = menu.viewport(layout.placement)
    const showViewport = layout.viewport && menuViewport.present
    const sections = fixture.items.map((item, index) => {
      const section = menu.item(item.value)
      const content = section.content(contentProps)
      const inViewport =
        showViewport && menu.api.internal.inViewport(item.value)
      const panel = content.present ? renderContent(item, index, content) : null
      return { item, section, panel, inViewport }
    })
    return (
      <div class="fixture">
        <button>Before</button>
        <nav aria-label={fixture.label} class="nav-menu" mix={menu.root()}>
          <ul
            class={
              options.orientation === "vertical"
                ? "nav-list vertical"
                : "nav-list"
            }
            mix={menu.list()}
          >
            {sections.map(({ item, section, panel, inViewport }) => {
              return (
                <li key={item.value} mix={section}>
                  <button class="nav-trigger" mix={section.trigger()}>
                    {item.trigger}
                  </button>
                  {!inViewport && panel
                    ? placePopup(options.container, panel)
                    : null}
                </li>
              )
            })}
            <li mix={menu.item("nav-link-item")}>
              <a
                class="nav-link"
                href={fixture.link.href}
                mix={menu.link({ current: true })}
              >
                {fixture.link.label}
              </a>
            </li>
          </ul>
          <div class="nav-indicator" mix={menu.indicator(indicatorOptions())} />
          {showViewport
            ? placePopup(
                options.container,
                <div class="nav-viewport" mix={menuViewport}>
                  {sections.map(({ panel, inViewport }) =>
                    inViewport ? panel : null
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
