import type { Handle } from "@remix-run/component"
import { createNavigationMenu } from "@ui-sdk/remix/navigation-menu"
import {
  ArrowRight,
  ChevronDown,
  Circle,
  CircleCheck,
  CircleQuestionMark,
} from "lucide"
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

const statuses = [
  { title: "Backlog", href: "#", icon: CircleQuestionMark },
  { title: "To do", href: "#", icon: Circle },
  { title: "Done", href: "#", icon: CircleCheck },
  { title: "All issues", href: "#", icon: ArrowRight, mirror: true },
]

const sections = [
  { value: "getting-started", label: "Getting started" },
  { value: "components", label: "Components" },
  { value: "with-icon", label: "With Icon" },
]

function Example(handle: Handle) {
  const menu = createNavigationMenu(handle, { onChange: () => handle.update() })

  function content(value: string) {
    if (value === "with-icon") {
      return (
        <ul>
          {statuses.map((status) => (
            <li key={status.title}>
              <a href={status.href} mix={menu.mix.link()}>
                <span mix={menu.mix.linkIcon({ mirror: status.mirror })}>
                  <Icon icon={status.icon} />
                </span>
                {status.title}
              </a>
            </li>
          ))}
        </ul>
      )
    }
    const pages = value === "getting-started" ? gettingStarted : components
    return (
      <ul data-slot="grid">
        {value === "getting-started" && (
          <li>
            <a href="#" data-variant="featured" mix={menu.mix.link()}>
              <span>ui-sdk</span>
              <span data-slot="hint">
                Accessible components for React, Vue, Svelte, Solid and Web
                Components.
              </span>
            </a>
          </li>
        )}
        {pages.map((page) => (
          <li key={page.title}>
            <a href={page.href} mix={menu.mix.link()}>
              <span>{page.title}</span>
              <span data-slot="hint">{page.description}</span>
            </a>
          </li>
        ))}
      </ul>
    )
  }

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
        <li mix={menu.mix.item("docs")}>
          <a href="#" mix={menu.mix.link()}>
            Docs
          </a>
        </li>
      </ul>
      {menu.viewport.present && (
        <div mix={menu.mix.viewport({ sideOffset: 8 })}>
          {sections.map(
            ({ value }) =>
              menu.content({ value }).present && (
                <div key={value} mix={menu.mix.content({ value })}>
                  {content(value)}
                </div>
              )
          )}
        </div>
      )}
    </nav>
  )
}

export { Example }
