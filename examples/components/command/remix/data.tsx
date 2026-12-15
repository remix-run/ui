import type { Handle } from "remix/component"
import {
  createCommand,
  type CommandData,
  type CommandDataItem,
} from "@ui-sdk/remix/command"
import { getLog } from "../../../shared/remix/log"

const commands: CommandData = [
  {
    type: "group",
    label: "Navigation",
    items: [
      { value: "home", label: "Go home", keywords: ["start"] },
      { value: "inbox", label: "Open inbox", shortcut: "mod+i" },
    ],
  },
  { type: "separator" },
  {
    type: "group",
    label: "Preferences",
    items: [
      {
        value: "theme",
        label: "Change theme…",
        items: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "system", label: "System" },
        ],
      },
      {
        value: "language",
        label: "Change language…",
        items: ["English", "Français", "Deutsch", "日本語"],
      },
      { value: "sign-out", label: "Sign out", shortcut: "mod+shift+q" },
    ],
  },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const command = createCommand(handle, {
    items: commands,
    onAction: (value) => log(`Ran ${value}`),
  })

  function renderCommands(
    items: CommandData,
    createItem = (
      props: Pick<CommandDataItem, "value" | "label" | "disabled" | "shortcut">
    ) => command.item(props)
  ) {
    return items.map((entry, index) => {
      if (typeof entry !== "string" && "type" in entry) {
        if (entry.type === "separator") {
          return <div key={`separator-${index}`} mix={command.separator()} />
        }
        const id = entry.label ?? `group-${index}`
        const listGroup = command.group({ id })
        return (
          <div key={id} mix={listGroup}>
            {entry.label && <div mix={listGroup.label()}>{entry.label}</div>}
            {renderCommands(entry.items, (props) => listGroup.item(props))}
          </div>
        )
      }
      const item: CommandDataItem =
        typeof entry === "string" ? { value: entry, label: entry } : entry
      const { value, label, disabled, shortcut } = item
      const option = createItem({ value, label, disabled, shortcut })
      const hint = option.shortcut()
      return (
        <div key={value} mix={option}>
          {label}
          {shortcut && <kbd mix={hint}>{hint.state.text}</kbd>}
        </div>
      )
    })
  }

  return () => {
    const list = command.list()
    return (
      <div data-slot="stack">
        <div mix={command}>
          <input
            aria-label="Search commands"
            placeholder="Type a command…"
            mix={command.input()}
          />
          <div mix={command.empty()}>No results found.</div>
          <div mix={list}>{renderCommands(list.state.items)}</div>
        </div>
      </div>
    )
  }
}

export { Example }
