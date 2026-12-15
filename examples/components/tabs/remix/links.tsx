import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"

const pages = [
  {
    value: "overview",
    href: "#project-overview",
    label: "Overview",
    content:
      "Hollis Grant started this project in March. It has 14 open issues.",
  },
  {
    value: "activity",
    href: "#project-activity",
    label: "Activity",
    content:
      "Wren Takahashi merged 3 pull requests and closed 5 issues this week.",
  },
  {
    value: "members",
    href: "#project-members",
    label: "Members",
    content:
      "Hollis Grant owns the project. Wren Takahashi and 3 others can edit it.",
  },
]

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "overview",
  })
  return () => (
    <div mix={tabs}>
      <div aria-label="Project" mix={tabs.list()}>
        {pages.map((page) => (
          <a key={page.value} href={page.href} mix={tabs.tab(page.value)}>
            {page.label}
          </a>
        ))}
        <span mix={tabs.indicator()} />
      </div>
      {pages.map((page) => (
        <div key={page.value} mix={tabs.panel(page.value)}>
          {page.content}
        </div>
      ))}
    </div>
  )
}

export { Example }
