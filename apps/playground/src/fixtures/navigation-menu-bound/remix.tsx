import { createRoot, type Handle } from "@remix-run/component"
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
  let syncing = false

  const setValue = (next: string | null) => {
    value = next
    handle.update()
  }
  exposeNavigationMenuValue(setValue)

  const menuOpts = () => ({
    delay: 0,
    closeDelay: 0,
    value,
    onValueChange: setValue,
    onOpenChangeComplete: (open: boolean) => {
      completed = [...completed, open]
      if (syncing) {
        handle.queueTask(() => handle.update())
      } else {
        handle.update()
      }
    },
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })
  const menu = createNavigationMenu(handle, menuOpts())

  const renderContent = (item: (typeof fixture.items)[number]) => (
    <div
      key={item.value}
      class="nav-content"
      mix={menu.mix.content({ value: item.value })}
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
    </div>
  )

  return () => {
    syncing = true
    try {
      menu.instance.setOptions({ ...menuOpts(), id: menu.instance.id })
    } finally {
      syncing = false
    }

    const showViewport = layout.viewport && menu.viewport.present
    return (
      <div class="fixture">
        <button>Before</button>
        <nav aria-label="Main" class="nav-menu" mix={menu.mix.root()}>
          <ul class="nav-list" mix={menu.mix.list()}>
            {fixture.items.map((item) => {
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
                  {!inVp && menu.content({ value: item.value }).present
                    ? renderContent(item)
                    : null}
                </li>
              )
            })}
          </ul>
          {showViewport ? (
            <div class="nav-viewport" mix={menu.mix.viewport()}>
              {fixture.items.map((item) =>
                menu.content({ value: item.value }).present &&
                menu.api.internal.inViewport(item.value)
                  ? renderContent(item)
                  : null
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
