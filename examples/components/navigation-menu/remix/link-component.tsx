import { on, type Handle } from "@remix-run/component"
import { createNavigationMenu } from "@ui-sdk/remix/navigation-menu"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

import { useLog } from "../../../shared/remix/log"
const gettingStarted = [
  {
    title: "Introduction",
    href: "#introduction",
    description: "Unstyled components with one core for every framework.",
  },
  {
    title: "Installation",
    href: "#installation",
    description:
      "Add the package for your framework and render your first part.",
  },
  {
    title: "Styling",
    href: "#styling",
    description: "Style parts with data attributes, CSS variables and any CSS.",
  },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  let route = "#introduction"
  const menu = createNavigationMenu(handle, { onChange: () => handle.update() })
  function navigate(href: string) {
    return on<HTMLAnchorElement, "click">("click", (event) => {
      event.preventDefault()
      route = href
      log(`Navigated to ${href}`)
      handle.update()
    })
  }

  return () => (
    <nav aria-label="Docs" mix={menu.mix.root()}>
      <ul mix={menu.mix.list()}>
        <li mix={menu.mix.item("guides")}>
          <button mix={menu.mix.trigger({ value: "guides" })}>
            Guides
            <Icon icon={ChevronDown} />
          </button>
        </li>
        <li mix={menu.mix.item("components")}>
          <a
            href="#components"
            mix={[
              menu.mix.link({ current: route === "#components" }),
              navigate("#components"),
            ]}
          >
            Components
          </a>
        </li>
      </ul>
      {menu.viewport.present && (
        <div mix={menu.mix.viewport({ sideOffset: 8 })}>
          {menu.content({ value: "guides" }).present && (
            <div mix={menu.mix.content({ value: "guides" })}>
              <ul>
                {gettingStarted.map((page) => (
                  <li key={page.title}>
                    <a
                      href={page.href}
                      mix={[
                        menu.mix.link({ current: route === page.href }),
                        navigate(page.href),
                      ]}
                    >
                      <span>{page.title}</span>
                      <span data-slot="hint">{page.description}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}

export { Example }
