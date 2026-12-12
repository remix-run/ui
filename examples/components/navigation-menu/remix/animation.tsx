import type { Handle } from "@remix-run/component"
import { createNavigationMenu } from "@ui-sdk/remix/navigation-menu"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

import { useLog } from "../../../shared/remix/log"
const gettingStarted = [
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
    description: "Style parts with data attributes, CSS variables and any CSS.",
  },
]

const components = [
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
  {
    title: "Tabs",
    href: "#",
    description:
      "Shows one panel of content at a time, picked from a list of tabs.",
  },
  {
    title: "Tooltip",
    href: "#",
    description:
      "A short label for a control, shown on hover or keyboard focus.",
  },
]

const sections = [
  { value: "guides", label: "Guides", links: gettingStarted },
  { value: "components", label: "Components", links: components },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const menu = createNavigationMenu(handle, {
    onValueChange: (value) => log(value ? `Showing ${value}` : "Closing"),
    onOpenChangeComplete: (open) =>
      log(open ? "Finished opening" : "Finished closing"),
    onChange: () => handle.update(),
  })
  return () => (
    <nav aria-label="Main" mix={menu.mix.root()}>
      <ul mix={menu.mix.list()}>
        {sections.map(({ value, label }) => (
          <li key={value} mix={menu.mix.item(value)}>
            <button mix={menu.mix.trigger({ value })}>
              {label}
              <Icon icon={ChevronDown} />
            </button>
          </li>
        ))}
      </ul>
      {menu.viewport.present && (
        <div data-variant="slide" mix={menu.mix.viewport({ sideOffset: 8 })}>
          {sections.map(
            ({ value, links }) =>
              menu.content({ value }).present && (
                <div key={value} mix={menu.mix.content({ value })}>
                  <ul data-slot={value === "components" ? "grid" : undefined}>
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
