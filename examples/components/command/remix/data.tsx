import type { Handle } from "@remix-run/component"
import {
  createCommand,
  type CommandData,
  type CommandDataItem,
} from "@ui-sdk/remix/command"
import { useLog } from "../../../shared/remix/log"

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
  const log = useLog(handle)
  const command = createCommand(handle, {
    items: commands,
    onAction: (value) => log(`Ran ${value}`),
    onChange: () => handle.update(),
  })

  function renderCommands(items: CommandData, group?: string) {
    return items.map((entry, index) => {
      if (typeof entry !== "string" && "type" in entry) {
        if (entry.type === "separator") {
          return (
            <div key={`separator-${index}`} mix={command.mix.separator()} />
          )
        }
        const id = entry.label
        return (
          <div key={id} mix={command.mix.group({ id })}>
            <div mix={command.mix.groupLabel({ id: id, group: id })}>
              {entry.label}
            </div>
            {renderCommands(entry.items, id)}
          </div>
        )
      }
      const item: CommandDataItem =
        typeof entry === "string" ? { value: entry, label: entry } : entry
      const { value, label, disabled, shortcut } = item
      return (
        <div
          key={value}
          mix={command.mix.item({ value, label, disabled, shortcut, group })}
        >
          {label}
          {shortcut && (
            <kbd mix={command.mix.shortcut({ shortcut })}>
              {command.shortcut({ shortcut }).text}
            </kbd>
          )}
        </div>
      )
    })
  }

  return () => (
    <div data-slot="stack">
      <div mix={command.mix.root()}>
        <input
          aria-label="Search commands"
          placeholder="Type a command…"
          mix={command.mix.input()}
        />
        <div mix={command.mix.empty()}>No results found.</div>
        <div mix={command.mix.list()}>{renderCommands(command.list.items)}</div>
      </div>
    </div>
  )
}

export { Example }
