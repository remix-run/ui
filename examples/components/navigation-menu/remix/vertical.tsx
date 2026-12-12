import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  return () => (
    <nav aria-label="Sidebar" mix={menu.mix.root()}>
      <ul mix={menu.mix.list()}>
        {sections.map(({ value, label }) => (
          <li key={value} mix={menu.mix.item(value)}>
            <button mix={menu.mix.trigger({ value })}>
              {label}
              <Icon icon={ChevronRight} />
            </button>
          </li>
        ))}
        <li mix={menu.mix.item("docs")}>
          <a href="#" mix={menu.mix.link()}>
            Docs
          </a>
        </li>
      </ul>
      {menu.viewport.present && (
        <div mix={menu.mix.viewport({ sideOffset: 8 })}>
          {sections.map(
            ({ value, links }) =>
              menu.content({ value }).present && (
                <div key={value} mix={menu.mix.content({ value })}>
                  <ul>
                    {links.map((link) => (
                      <li key={link.title}>
                        <a href={link.href} mix={menu.mix.link()}>
                          <span>{link.title}</span>
                          <span data-slot="hint">{link.description}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )
          )}
        </div>
      )}
    </nav>
  )
}

export { Example }
