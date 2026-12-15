import { Check, ChevronDown } from "lucide"
import { createSelect } from "@ui-sdk/remix/select"
import { Icon } from "../../../shared/remix/icon"
import { createCommand } from "@ui-sdk/remix/command"
import { type Handle } from "remix/component"

const commands = [
  { label: "Home" },
  { label: "Inbox", keywords: ["mail", "messages"] },
  { label: "Documents" },
  { label: "Downloads" },
  { label: "New file" },
  { label: "New folder" },
  { label: "Copy" },
  { label: "Paste" },
  { label: "Delete", keywords: ["remove", "trash"] },
  { label: "Zoom in" },
  { label: "Zoom out" },
  { label: "Search emoji", keywords: ["smiley", "face"] },
  { label: "Keyboard shortcuts", keywords: ["hotkeys"] },
  { label: "Settings", keywords: ["preferences"] },
]
const modes = [
  { value: "fuzzy", label: "Fuzzy" },
  { value: "contains", label: "Contains" },
  { value: "startsWith", label: "Starts with" },
  { value: "words", label: "Words" },
] satisfies { value: Mode; label: string }[]
type Mode = "fuzzy" | "contains" | "startsWith" | "words"
function words(
  item: {
    label: string
  },
  query: string
) {
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) =>
      item.label
        .toLowerCase()
        .split(" ")
        .some((part) => part.startsWith(word))
    )
}
function Example(handle: Handle) {
  let mode: Mode = "fuzzy"

  const select = createSelect(handle, {
    items: modes,
    value: mode,
    onValueChange: (next) => {
      if (next !== null) {
        mode = next
        handle.update()
      }
    },
  })

  const command = createCommand(handle, {
    filter: mode,
  })
  return () => {
    select.setOptions({ value: mode })
    command.setOptions({
      filter: mode === "words" ? words : mode,
    })
    const value = select.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <div mix={select.label()}>Filter</div>
          <button mix={select.trigger()}>
            <span mix={value}>
              {value.state.placeholder
                ? select.state.placeholder
                : value.state.label}
            </span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {modes.map((option) => {
              const item = select.item({ value: option.value })
              return (
                <div key={option.value} mix={item}>
                  {option.label}
                  <span mix={item.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>
        <div mix={command}>
          <input
            aria-label="Search commands"
            placeholder="Try “nf”, “zo in” or “smiley”"
            mix={command.input()}
          />
          <div mix={command.empty()}>No results found.</div>
          <div mix={command.list()}>
            {commands.map((entry) => (
              <div
                key={entry.label}
                mix={command.item({
                  value: entry.label,
                  keywords: entry.keywords,
                })}
              >
                {entry.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
