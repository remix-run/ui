import type { OptionsOf, Primitive } from "@ui-sdk/core"
import { bindPrimitive, type PrimitiveBehavior } from "../src/primitive"
import type { Handle } from "remix/component"
import { createAutocomplete } from "../src/autocomplete"
import { createCombobox } from "../src/combobox"
import { createCommand } from "../src/command"
import { createSelect } from "../src/select"
import { createListbox } from "../src/listbox"
import { createTriggerMenu } from "../src/trigger-menu"

declare const handle: Handle
const people = [{ value: "sam", label: "Sam", avatar: "sam.jpg" }]
const combo = createCombobox(handle, { items: people })
const comboList = combo.list()
comboList.subscribe(handle, "items")
comboList.state.items[0].avatar.toUpperCase()
combo.subscribe(handle)
combo.part("list").state.items[0].avatar.toUpperCase()
// @ts-expect-error The supplied rows have no disabled field.
void combo.list().state.items[0].disabled
// @ts-expect-error Inferring rows must still reject unknown options.
createCombobox(handle, { items: people, itmes: people })

const autocomplete = createAutocomplete(handle, { items: ["Sam"] })
autocomplete.list().state.items[0].toUpperCase()

const select = createSelect(handle, {
  items: people,
  emptyItems: [{ type: "group" as const, items: people }],
})
const row = select.list().state.items[0]
// @ts-expect-error Recent results include groups.
void row.avatar
if ("items" in row) {
  row.items[0].avatar.toUpperCase()
} else {
  row.avatar.toUpperCase()
}

const menu = createTriggerMenu(handle, {
  triggers: [
    { char: "@", items: async () => people },
    { char: "#", items: ["general"] },
  ],
})
const suggestion = menu.content().state.items[0]
// @ts-expect-error A channel is a string.
void suggestion.avatar
if (typeof suggestion !== "string") {
  suggestion.avatar.toUpperCase()
}

const commands = [
  {
    value: "status",
    label: "Status",
    arguments: [{ name: "status", items: async () => ["away"] }],
  },
]
const slash = createTriggerMenu(handle, {
  triggers: [{ char: "/", items: [{ type: "group", items: commands }] }],
})
// @ts-expect-error Argument suggestions can be strings.
void slash.content().state.items[0].type

const command = createCommand(handle, { items: people })
command.list().state.items[0].avatar.toUpperCase()
const pages = createCommand(handle, {
  items: [
    {
      type: "group",
      items: [{ value: "files", label: "Files", items: ["open"] }],
    },
  ],
})
// @ts-expect-error The next page contains strings.
void pages.list().state.items[0].type

const grouped = createCombobox(handle, {
  items: [{ type: "group", items: people }, { type: "separator" }, ...people],
})
const entry = grouped.list().state.items[0]
if ("type" in entry && entry.type === "group") {
  entry.items[0].avatar.toUpperCase()
}

declare const broad: ReturnType<typeof createCombobox>
const broadRow = broad.list().state.items[0]
if (typeof broadRow !== "string" && "value" in broadRow) {
  broadRow.label.toUpperCase()
}

function create<P extends Primitive>(primitive: P, options: OptionsOf<P>) {
  const behavior: PrimitiveBehavior<P> = bindPrimitive(primitive)(
    handle,
    options
  )
  behavior.setOptions(options)
  return behavior
}
void create

const groupedMenu = createTriggerMenu(handle, {
  triggers: [
    {
      char: "@",
      items: [
        { type: "group", items: people },
        { type: "separator" },
        ...people,
      ],
    },
  ],
})
const groupedRow = groupedMenu.content().state.items[0]
if ("type" in groupedRow && groupedRow.type === "group") {
  groupedRow.items[0].avatar.toUpperCase()
}

const pair: [string, (typeof people)[number]] = ["Alex", people[0]]
const filtered = createCombobox(handle, {
  items: [{ type: "group", label: "People", items: pair }],
})
const group = filtered.list().state.items[0]
group.label.toUpperCase()
// @ts-expect-error Filtering can leave the person first.
group.items[0].toUpperCase()

combo.group().label()
combo.item("sam").indicator()
combo.item("sam").part("item-indicator", { keepMounted: true })
combo.groupLabel({ group: "people", id: "people" })
combo.itemIndicator({ item: "sam" })
// @ts-expect-error A standalone indicator needs an item.
combo.itemIndicator()
// @ts-expect-error A list does not supply the item's key.
select.list().part("item-indicator")
// @ts-expect-error Only a group supplies both its id and key.
autocomplete.groupLabel({ group: "people" })
// @ts-expect-error The group's id does not supply the group key.
command.part("group-label", { id: "people" })
// @ts-expect-error A standalone label needs a group.
menu.groupLabel()
// @ts-expect-error Keeping an indicator mounted still needs its item.
createListbox(handle).itemIndicator({ keepMounted: true })
