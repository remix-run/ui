import type { Handle } from "remix/component"
import { createNavigationMenu } from "@ui-sdk/remix/navigation-menu"
import { ChevronDown, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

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

const groups = [
  {
    value: "overlays",
    label: "Overlays",
    links: [
      { title: "Dialog", href: "#" },
      { title: "Popover", href: "#" },
      { title: "Tooltip", href: "#" },
    ],
  },
  {
    value: "forms",
    label: "Forms",
    links: [
      { title: "Input", href: "#" },
      { title: "Select", href: "#" },
      { title: "Checkbox", href: "#" },
    ],
  },
]

function Submenu(handle: Handle) {
  const menu = createNavigationMenu(handle, { orientation: "vertical" })
  return () => (
    <div mix={menu}>
      <ul mix={menu.list()}>
        {groups.map(({ value, label, links }) => {
          const section = menu.item(value)
          return (
            <li key={value} mix={section}>
              <button mix={section.trigger()}>
                {label}
                <Icon icon={ChevronRight} />
              </button>
              <div
                mix={section.content({
                  sideOffset: 9,
                  alignOffset: -5,
                })}
              >
                <ul>
                  {links.map((link) => (
                    <li key={link.title}>
                      <a href={link.href} mix={menu.link()}>
                        <span>{link.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Example(handle: Handle) {
  const menu = createNavigationMenu(handle)
  const sections = [
    { value: "guides", label: "Guides" },
    { value: "components", label: "Components" },
  ]

  return () => (
    <nav aria-label="Main" mix={menu}>
      <ul mix={menu.list()}>
        {sections.map(({ value, label }) => {
          const section = menu.item(value)
          return (
            <li key={value} mix={section}>
              <button mix={section.trigger()}>
                {label}
                <Icon icon={ChevronDown} />
              </button>
            </li>
          )
        })}
      </ul>
      <div mix={menu.viewport({ sideOffset: 8 })}>
        {sections.map(({ value }) => (
          <div key={value} mix={menu.item(value).content()}>
            {value === "guides" ? (
              <ul>
                {gettingStarted.map((link) => (
                  <li key={link.title}>
                    <a href={link.href} mix={menu.link()}>
                      <span>{link.title}</span>
                      <span data-slot="hint">{link.description}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <menu.Context item={value}>
                <Submenu />
              </menu.Context>
            )}
          </div>
        ))}
      </div>
    </nav>
  )
}

export { Example }
