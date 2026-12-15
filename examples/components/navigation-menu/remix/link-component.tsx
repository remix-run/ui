import { on, type Handle } from "remix/component"
import { createNavigationMenu } from "@ui-sdk/remix/navigation-menu"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

import { getLog } from "../../../shared/remix/log"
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
  const log = getLog(handle)
  let route = "#introduction"
  const menu = createNavigationMenu(handle)
  function navigate(href: string) {
    return on<HTMLAnchorElement, "click">("click", (event) => {
      event.preventDefault()
      route = href
      log(`Navigated to ${href}`)
      handle.update()
    })
  }

  return () => {
    const guides = menu.item("guides")
    return (
      <nav aria-label="Docs" mix={menu}>
        <ul mix={menu.list()}>
          <li mix={guides}>
            <button mix={guides.trigger()}>
              Guides
              <Icon icon={ChevronDown} />
            </button>
          </li>
          <li mix={menu.item("components")}>
            <a
              href="#components"
              mix={[
                menu.link({ current: route === "#components" }),
                navigate("#components"),
              ]}
            >
              Components
            </a>
          </li>
        </ul>
        <div mix={menu.viewport({ sideOffset: 8 })}>
          <div mix={guides.content()}>
            <ul>
              {gettingStarted.map((page) => (
                <li key={page.title}>
                  <a
                    href={page.href}
                    mix={[
                      menu.link({ current: route === page.href }),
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
        </div>
      </nav>
    )
  }
}

export { Example }
