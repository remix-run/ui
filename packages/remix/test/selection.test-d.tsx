import type { Handle } from "remix/component"
import { createSelect, createSelectController } from "../src/select"
import { createCombobox } from "../src/combobox"
import { createListbox } from "../src/listbox"

declare const handle: Handle
const person = { id: 1, name: "Sam" }
const items = [{ value: person, label: person.name, avatar: "sam.jpg" }]
const select = createSelect(handle, {
  defaultValue: person,
  itemToValue: (person) => String(person.id),
  itemToLabel: (person) => person.name,
  isItemEqualToValue: (a, b) => a.id === b.id,
  onValueChange(person, details) {
    details.cancel()
    person?.name.toUpperCase()
    // @ts-expect-error No email on a person.
    person?.email
    // @ts-expect-error A single selection can be cleared.
    person.name
  },
})
select.value().state.value?.id.toFixed()
select.subscribe(handle)
select.state.value?.name.toUpperCase()
select.api.getValue()?.id.toFixed()
select.api.setValue(null)
// @ts-expect-error Select a person.
select.api.setValue("Sam")
// @ts-expect-error Select a person.
select.item({ value: "Sam" })
// @ts-expect-error An object is passed through props.
select.item("Sam")
// @ts-expect-error A group inherits its selection type.
select.group().item({ value: 1 })

const combo = createCombobox(handle, {
  items,
  multiple: true,
  onValueChange(people) {
    people[0].id.toFixed()
    // @ts-expect-error Multiple selections are arrays.
    people.id
  },
})
combo.list().state.items[0].avatar.toUpperCase()
combo.value().state.value[0].id.toFixed()
combo.chip({ value: person }).state.value.id.toFixed()
// @ts-expect-error Chips take a person.
combo.chip({ value: 1 })
// @ts-expect-error A remove button takes the same value as its chip.
combo.chip({ value: person }).remove({ value: "Sam" })

const list = createListbox(handle, {
  items,
  itemToValue: (person) => String(person.id),
  onValueChange(person) {
    person?.id.toFixed()
    // @ts-expect-error Rows wrap values.
    person?.avatar
  },
})
list.state.value?.name.toUpperCase()

const controller = createSelectController<typeof person>()
createSelect(handle, { controller }).value().state.value?.name.toUpperCase()
createSelect<typeof person>(handle).state.value?.name.toUpperCase()
createCombobox<typeof person>(handle).api.setValue(person)
createListbox<typeof person>(handle).item({ value: person })
createSelect<typeof person>(handle, {
  multiple: true,
  onValueChange(people) {
    people[0].id.toFixed()
  },
}).state.value[0].name.toUpperCase()
createCombobox<typeof person>(handle, { multiple: true }).api.setValue([person])
createListbox<typeof person>(handle, {
  multiple: true,
}).state.value[0].id.toFixed()
// @ts-expect-error Multiple selection requires an array.
createSelect<typeof person>(handle, { multiple: true, value: person })
// @ts-expect-error A multiple selection needs the multiple option.
createSelect<typeof person, true>(handle)

const explicit: ReturnType<typeof createSelect<typeof person>> = createSelect<
  typeof person
>(handle, { items })
explicit.value().state.value?.name.toUpperCase()
const first = explicit.list().state.items[0]
if ("value" in first) {
  first.value.name.toUpperCase()
  explicit.item(first)
  // @ts-expect-error A person has no email.
  first.value.email
}
const selected = createCombobox<typeof person>(handle, {
  items,
  multiple: true,
})
const row = selected.list().state.items[0]
if ("value" in row) {
  selected.item(row)
  selected.chip({ value: row.value })
}

const many = createCombobox(handle, {
  multiple: true,
  defaultValue: [person],
  onValueChange(people) {
    people[0].name.toUpperCase()
    // @ts-expect-error No email on a person.
    people[0].email
  },
})
many.value().state.value[0].name.toUpperCase()

const multiple = createListbox(handle, {
  multiple: true,
  defaultValue: [person],
})
multiple.state.value[0].name.toUpperCase()
// @ts-expect-error Multiple selections take arrays.
multiple.api.setValue(person)

// @ts-expect-error An array result requires multiple selection.
createSelect<string, true>(handle, {})
createSelect(handle, { value: null }).item("a")
createCombobox(handle, { multiple: true, defaultValue: [] }).item("a")
const cleared = createSelect(handle, { value: null, items })
cleared.state.value?.id.toFixed()
const empty = createSelect(handle, { items: ["a"], value: null })
empty.state.value?.toUpperCase()
empty.list().state.items[0].toUpperCase()
createSelect(handle, {
  items: ["a"],
  multiple: true,
  defaultValue: [],
}).state.value.map(String)
// @ts-expect-error The selected value must match the rows.
createCombobox(handle, { items, value: "Sam" })
// @ts-expect-error setOptions enforces the selected value type.
select.setOptions({ value: "Sam" })
// @ts-expect-error Multiple selection always takes an array.
createSelect(handle, { multiple: true, value: "Sam" })
// @ts-expect-error Empty values still use the supplied rows.
cleared.state.value?.email
// @ts-expect-error A listbox has no emptyItems option.
createListbox(handle, { emptyItems: ["a"] })
const initial = createSelect(handle, {
  items,
  multiple: true,
  defaultValue: [],
})
initial.list().state.items[0].avatar.toUpperCase()
initial.state.value[0].id.toFixed()

const multi = createSelectController<typeof person, true>()
// @ts-expect-error A multiple controller requires multiple selection.
createSelect(handle, { controller: multi })
createSelect(handle, { multiple: true, controller: multi })
  .api.getValue()[0]
  .id.toFixed()
const single = createSelectController<string>()
// @ts-expect-error A single controller cannot accept arrays.
createSelect(handle, { multiple: true, controller: single })
