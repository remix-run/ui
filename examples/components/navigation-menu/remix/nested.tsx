import type { Handle } from "@remix-run/component"
import {
  createNavigationMenu,
  type NavigationMenuApi,
} from "@ui-sdk/remix/navigation-menu"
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

function Submenu(handle: Handle<{ parent: NavigationMenuApi }>) {
  const menu = createNavigationMenu(handle, {
    orientation: "vertical",
    parent: { api: handle.props.parent, item: "components" },
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={menu.mix.root()}>
      <ul mix={menu.mix.list()}>
        {groups.map(({ value, label, links }) => (
          <li key={value} mix={menu.mix.item(value)}>
            <button mix={menu.mix.trigger({ value })}>
              {label}
              <Icon icon={ChevronRight} />
            </button>
            {menu.content({ value }).present && (
              <div
                mix={menu.mix.content({
                  value,
                  sideOffset: 9,
                  alignOffset: -5,
                })}
              >
                <ul>
                  {links.map((link) => (
                    <li key={link.title}>
                      <a href={link.href} mix={menu.mix.link()}>
                        <span>{link.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Example(handle: Handle) {
  const menu = createNavigationMenu(handle, { onChange: () => handle.update() })
  const sections = [
    { value: "guides", label: "Guides" },
    { value: "components", label: "Components" },
  ]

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
        <div mix={menu.mix.viewport({ sideOffset: 8 })}>
          {sections.map(
            ({ value }) =>
              menu.content({ value }).present && (
                <div key={value} mix={menu.mix.content({ value })}>
                  {value === "guides" ? (
                    <ul>
                      {gettingStarted.map((link) => (
                        <li key={link.title}>
                          <a href={link.href} mix={menu.mix.link()}>
                            <span>{link.title}</span>
                            <span data-slot="hint">{link.description}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Submenu parent={menu.api} />
                  )}
                </div>
              )
          )}
        </div>
      )}
    </nav>
  )
}

export { Example }
