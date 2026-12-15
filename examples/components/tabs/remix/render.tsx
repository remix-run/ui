import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"

const folders = [
  {
    value: "inbox",
    label: "Inbox",
    count: 12,
    content: "12 conversations, 3 of them unread.",
  },
  {
    value: "unread",
    label: "Unread",
    count: 3,
    content: "Hollis Grant, Inès Moreau and Kofi Mensah wrote to you.",
  },
  {
    value: "archived",
    label: "Archived",
    count: 0,
    content: "Nothing archived yet. Archived mail stays searchable.",
  },
]

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "inbox",
  })
  return () => (
    <div mix={tabs}>
      <div aria-label="Mail" mix={tabs.list()}>
        {folders.map((folder) => (
          <button key={folder.value} mix={tabs.tab(folder.value)}>
            {folder.label}
            {folder.count > 0 && <span data-slot="badge">{folder.count}</span>}
          </button>
        ))}
      </div>
      {folders.map(({ value, content }) => (
        <div key={value} mix={tabs.panel(value)}>
          {content}
        </div>
      ))}
    </div>
  )
}

export { Example }
