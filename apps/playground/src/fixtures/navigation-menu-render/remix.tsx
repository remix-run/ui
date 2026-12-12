import {
  createRoot,
  on,
  type RemixNode,
  type Handle,
} from "@remix-run/component"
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
          navigation.mix.link({ current }),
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
    onChange: () => handle.update(),
    onValueChange(value, { reason }) {
      action = `${value ?? "close"}: ${reason}`
    },
  })
  const guides = { value: "guides" }
  return () => (
    <div class="fixture">
      <button>Before</button>
      <nav class="nav-menu" aria-label="Docs" mix={navigation.mix.root()}>
        <ul class="nav-list" mix={navigation.mix.list()}>
          <li mix={navigation.mix.item(guides)}>
            <button
              class={
                navigation.trigger(guides).open
                  ? "nav-trigger is-open"
                  : "nav-trigger is-closed"
              }
              mix={navigation.mix.trigger(guides)}
            >
              Guides{" "}
              <span aria-hidden="true">
                {navigation.trigger(guides).open ? "▲" : "▼"}
              </span>
            </button>
          </li>
        </ul>
        {navigation.viewport.present ? (
          <div class="nav-viewport" mix={navigation.mix.viewport()}>
            {navigation.content(guides).present ? (
              <section
                class="nav-content"
                aria-label="Guides panel"
                mix={navigation.mix.content(guides)}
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
