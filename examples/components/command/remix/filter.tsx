import { Check, ChevronDown } from "lucide"
import { createSelect } from "@ui-sdk/remix/select"
import { Icon } from "../../../shared/remix/icon"
import { createCommand } from "@ui-sdk/remix/command"
import { type Handle } from "@remix-run/component"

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
]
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
  function setMode(next: typeof mode) {
    mode = next
    update()
  }
  const selectOptions = () =>
    ({
      items: modes,
      value: mode,
      onValueChange: (next) => next && setMode(next as Mode),
    }) satisfies NonNullable<Parameters<typeof createSelect>[1]>
  const select = createSelect(handle, {
    ...selectOptions(),
    onChange: () => handle.update(),
  })
  const commandOptions = () =>
    ({ filter: mode === "words" ? words : mode }) satisfies NonNullable<
      Parameters<typeof createCommand>[1]
    >
  const command = createCommand(handle, {
    ...commandOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    select.instance.setOptions({ ...selectOptions(), id: select.instance.id })
    command.instance.setOptions({
      ...commandOptions(),
      id: command.instance.id,
    })
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <div mix={select.mix.label()}>Filter</div>
        <button mix={select.mix.trigger()}>
          <span mix={select.mix.value()}>
            {select.value.placeholder
              ? select.state.placeholder
              : select.value.label}
          </span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content().present ? (
          <div mix={select.mix.content()}>
            {modes.map((option) => (
              <div
                key={option.value}
                mix={select.mix.item({ value: option.value })}
              >
                {option.label}
                {select.itemIndicator({
                  item: select.api.internal.keyOf(option.value),
                }).present ? (
                  <span
                    mix={select.mix.itemIndicator({
                      item: select.api.internal.keyOf(option.value),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
      <div mix={command.mix.root()}>
        <input
          aria-label="Search commands"
          placeholder="Try “nf”, “zo in” or “smiley”"
          mix={command.mix.input()}
        />
        <div mix={command.mix.empty()}>No results found.</div>
        <div mix={command.mix.list()}>
          {commands.map((entry) => (
            <div
              key={entry.label}
              mix={command.mix.item({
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

export { Example }
