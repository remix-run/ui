import type { Handle } from "@remix-run/component"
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
    onPresent: () => handle.update(),
  })
  return () => (
    <div mix={tabs.mix.root()}>
      <div aria-label="Mail" mix={tabs.mix.list()}>
        {folders.map((folder) => (
          <button key={folder.value} mix={tabs.mix.tab(folder.value)}>
            {folder.label}
            {folder.count > 0 && <span data-slot="badge">{folder.count}</span>}
          </button>
        ))}
      </div>
      {folders.map(
        ({ value, content }) =>
          tabs.panel(value).present && (
            <div key={value} mix={tabs.mix.panel(value)}>
              {content}
            </div>
          )
      )}
    </div>
  )
}

export { Example }
