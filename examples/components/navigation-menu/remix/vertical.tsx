import type { Handle } from "remix/component"
import { createNavigationMenu } from "@ui-sdk/remix/navigation-menu"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const sections = [
  {
    value: "guides",
    label: "Guides",
    links: [
      {
        title: "Introduction",
        href: "#",
        description: "Unstyled components with one core for every framework.",
      },
      {
        title: "Installation",
        href: "#",
        description:
          "Add the package for your framework and render your first part.",
      },
      {
        title: "Styling",
        href: "#",
        description:
          "Style parts with data attributes, CSS variables and any CSS.",
      },
    ],
  },
  {
    value: "components",
    label: "Components",
    links: [
      {
        title: "Alert Dialog",
        href: "#",
        description:
          "Asks for a decision before anything else on the page can be used.",
      },
      {
        title: "Hover Card",
        href: "#",
        description:
          "A preview of what a link points to, for people who pause on it.",
      },
      {
        title: "Progress",
        href: "#",
        description: "Shows how far along a task is, like an upload.",
      },
      {
        title: "Scroll Area",
        href: "#",
        description: "Scrolls its content with scrollbars you can style.",
      },
    ],
  },
]

function Example(handle: Handle) {
  const menu = createNavigationMenu(handle, {
    orientation: "vertical",
  })
  return () => (
    <nav aria-label="Sidebar" mix={menu}>
      <ul mix={menu.list()}>
        {sections.map(({ value, label }) => {
          const section = menu.item(value)
          return (
            <li key={value} mix={section}>
              <button mix={section.trigger()}>
                {label}
                <Icon icon={ChevronRight} />
              </button>
            </li>
          )
        })}
        <li mix={menu.item("docs")}>
          <a href="#" mix={menu.link()}>
            Docs
          </a>
        </li>
      </ul>
      <div mix={menu.viewport({ sideOffset: 8 })}>
        {sections.map(({ value, links }) => (
          <div key={value} mix={menu.item(value).content()}>
            <ul>
              {links.map((link) => (
                <li key={link.title}>
                  <a href={link.href} mix={menu.link()}>
                    <span>{link.title}</span>
                    <span data-slot="hint">{link.description}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  )
}

export { Example }
