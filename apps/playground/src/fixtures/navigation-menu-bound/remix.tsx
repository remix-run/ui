import { createRoot, type Handle } from "remix/component"
import { createNavigationMenu } from "@ui-sdk/remix/navigation-menu"
import {
  exposeNavigationMenuValue,
  navigationMenuFixture as fixture,
  navigationMenuLayout,
} from "tests/fixtures/navigation-menu.ts"

function Fixture(handle: Handle) {
  const layout = navigationMenuLayout()
  let value: string | null = null
  let completed: boolean[] = []

  const setValue = (next: string | null) => {
    value = next
    handle.update()
  }
  exposeNavigationMenuValue(setValue)

  const menu = createNavigationMenu(handle, {
    delay: 0,
    closeDelay: 0,
    value,
    onValueChange: setValue,
    onOpenChangeComplete: (open) => {
      completed = [...completed, open]
      handle.update()
    },
  })

  const renderContent = (
    item: (typeof fixture.items)[number],
    content: ReturnType<typeof menu.content>
  ) => (
    <div key={item.value} class="nav-content" mix={content}>
      <ul>
        {item.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} mix={menu.link()}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )

  return () => {
    menu.setOptions({ value })
    const viewport = menu.viewport()
    const showViewport = layout.viewport && viewport.present
    const sections = fixture.items.map((item) => {
      const section = menu.item(item.value)
      const content = section.content()
      const inViewport =
        showViewport && menu.api.internal.inViewport(item.value)
      const panel = content.present ? renderContent(item, content) : null
      return { item, section, panel, inViewport }
    })
    return (
      <div class="fixture">
        <button>Before</button>
        <nav aria-label="Main" class="nav-menu" mix={menu.root()}>
          <ul class="nav-list" mix={menu.list()}>
            {sections.map(({ item, section, panel, inViewport }) => {
              return (
                <li key={item.value} mix={section}>
                  <button class="nav-trigger" mix={section.trigger()}>
                    {item.trigger}
                  </button>
                  {inViewport ? null : panel}
                </li>
              )
            })}
          </ul>
          {showViewport ? (
            <div class="nav-viewport" mix={viewport}>
              {sections.map(({ panel, inViewport }) =>
                inViewport ? panel : null
              )}
            </div>
          ) : null}
        </nav>
        <button>After</button>
        <output role="status" aria-label="Completed">
          {completed.join(",")}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
