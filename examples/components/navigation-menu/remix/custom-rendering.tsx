import type { Handle } from "remix/component"
import { createNavigationMenu } from "@ui-sdk/remix/navigation-menu"
import { Minus, Plus } from "lucide"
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
  const menu = createNavigationMenu(handle)
  return () => {
    const pricing = menu.item("pricing")
    return (
      <nav aria-label="Main" mix={menu}>
        <ul mix={menu.list()}>
          {sections.map(({ value, label }) => {
            const section = menu.item(value)
            const menuTrigger = section.trigger()
            return (
              <li key={value} mix={section}>
                <button mix={menuTrigger}>
                  {label}
                  <Icon icon={menuTrigger.state.open ? Minus : Plus} />
                </button>
              </li>
            )
          })}
          <li mix={pricing}>
            <button mix={pricing.trigger({ disabled: true })}>
              Pricing{" "}
              <span data-slot="badge" data-show="disabled">
                Soon
              </span>
            </button>
          </li>
        </ul>
        <div mix={menu.viewport({ sideOffset: 8 })}>
          {sections.map(({ value, label, links }) => {
            const content = menu.item(value).content()
            return (
              <section aria-label={label} key={value} mix={content}>
                <p data-slot="hint">
                  {content.state.motion
                    ? `Moved in ${content.state.motion}`
                    : "Opened"}
                </p>
                <ul>
                  {links.map((link, index) => (
                    <li key={link.title}>
                      <a
                        href={link.href}
                        mix={menu.link({ current: index === 0 })}
                      >
                        <span>{link.title}</span>
                        {index === 0 && (
                          <span data-slot="hint" data-show="current">
                            You're here
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
          <div mix={pricing.content()}>Plans for teams.</div>
        </div>
      </nav>
    )
  }
}

export { Example }
