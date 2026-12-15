import { createRoot, on, type RemixNode, type Handle } from "remix/component"
import { createNavigationMenu } from "@ui-sdk/remix/navigation-menu"

function RouterLink(
  handle: Handle<{
    navigation: ReturnType<typeof createNavigationMenu>
    to: string
    children: RemixNode
    current?: boolean
  }>
) {
  return () => {
    const { navigation, to, children, current } = handle.props
    return (
      <a
        href={to}
        mix={[
          navigation.link({ current }),
          on("click", (event) => {
            event.preventDefault()
            history.pushState(null, "", to)
          }),
        ]}
      >
        {children}
      </a>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  const navigation = createNavigationMenu(handle, {
    onValueChange(value, { reason }) {
      action = `${value ?? "close"}: ${reason}`
    },
  })
  const guides = { value: "guides" }
  return () => {
    const navigationTrigger = navigation.trigger(guides)
    const navigationViewport = navigation.viewport()
    const navigationContent = navigation.content(guides)
    return (
      <div class="fixture">
        <button>Before</button>
        <nav class="nav-menu" aria-label="Docs" mix={navigation.root()}>
          <ul class="nav-list" mix={navigation.list()}>
            <li mix={navigation.item(guides)}>
              <button
                class={
                  navigationTrigger.state.open
                    ? "nav-trigger is-open"
                    : "nav-trigger is-closed"
                }
                mix={navigationTrigger}
              >
                Guides{" "}
                <span aria-hidden="true">
                  {navigationTrigger.state.open ? "▲" : "▼"}
                </span>
              </button>
            </li>
          </ul>
          {navigationViewport.present ? (
            <div class="nav-viewport" mix={navigationViewport}>
              {navigationContent.present ? (
                <section
                  class="nav-content"
                  aria-label="Guides panel"
                  mix={navigationContent}
                >
                  <RouterLink navigation={navigation} to="#intro" current>
                    Introduction
                  </RouterLink>
                  <RouterLink navigation={navigation} to="#install">
                    Install
                  </RouterLink>
                </section>
              ) : null}
            </div>
          ) : null}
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

export { mount }
