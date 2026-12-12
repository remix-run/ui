import type { Handle } from "@remix-run/component"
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
  const menu = createNavigationMenu(handle, { onChange: () => handle.update() })
  return () => (
    <nav aria-label="Main" mix={menu.mix.root()}>
      <ul mix={menu.mix.list()}>
        {sections.map(({ value, label }) => (
          <li key={value} mix={menu.mix.item(value)}>
            <button mix={menu.mix.trigger({ value })}>
              {label}
              <Icon icon={menu.trigger({ value }).open ? Minus : Plus} />
            </button>
          </li>
        ))}
        <li mix={menu.mix.item("pricing")}>
          <button mix={menu.mix.trigger({ value: "pricing", disabled: true })}>
            Pricing{" "}
            <span data-slot="badge" data-show="disabled">
              Soon
            </span>
          </button>
        </li>
      </ul>
      {menu.viewport.present && (
        <div mix={menu.mix.viewport({ sideOffset: 8 })}>
          {sections.map(
            ({ value, label, links }) =>
              menu.content({ value }).present && (
                <section
                  aria-label={label}
                  key={value}
                  mix={menu.mix.content({ value })}
                >
                  <p data-slot="hint">
                    {menu.content({ value }).motion
                      ? `Moved in ${menu.content({ value }).motion}`
                      : "Opened"}
                  </p>
                  <ul>
                    {links.map((link, index) => (
                      <li key={link.title}>
                        <a
                          href={link.href}
                          mix={menu.mix.link({ current: index === 0 })}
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
          )}
          {menu.content({ value: "pricing" }).present && (
            <div mix={menu.mix.content({ value: "pricing" })}>
              Plans for teams.
            </div>
          )}
        </div>
      )}
    </nav>
  )
}

export { Example }
