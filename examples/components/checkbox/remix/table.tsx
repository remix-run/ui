import { Check, Minus } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createCheckboxGroup, createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, type Handle } from "@remix-run/component"

const people = [
  {
    id: "hollis",
    name: "Hollis Grant",
    email: "hollis@example.com",
    role: "Owner",
  },
  {
    id: "ines",
    name: "Inès Moreau",
    email: "ines@example.com",
    role: "Editor",
  },
  {
    id: "kofi",
    name: "Kofi Mensah",
    email: "kofi@example.com",
    role: "Viewer",
  },
  {
    id: "wren",
    name: "Wren Takahashi",
    email: "wren@example.com",
    role: "Editor",
  },
]
function CheckboxOption(
  handle: Handle<{
    options: NonNullable<Parameters<typeof createCheckbox>[1]>
    children?: RemixNode
    "aria-label"?: string
  }>
) {
  const checkbox = createCheckbox(handle, {
    ...handle.props.options,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button aria-label={handle.props["aria-label"]} mix={checkbox.mix.root()}>
        {checkbox.indicator.present && (
          <span mix={checkbox.mix.indicator()}>{handle.props.children}</span>
        )}
      </button>
      {checkbox.input.present && <input mix={checkbox.mix.input()} />}
    </>
  )
}
function Example(handle: Handle) {
  const log = useLog(handle)
  let selected = ["hollis"]
  function setSelected(next: typeof selected) {
    selected = next
    update()
  }
  const checkboxGroupOptions = () =>
    ({
      value: selected,
      onValueChange: (next) => {
        setSelected(next)
        log(`${next.length} of ${people.length} selected`)
      },
      allValues: people.map((person) => person.id),
    }) satisfies NonNullable<Parameters<typeof createCheckboxGroup>[1]>
  const checkboxGroup = createCheckboxGroup(handle, {
    ...checkboxGroupOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    checkboxGroup.instance.setOptions({
      ...checkboxGroupOptions(),
      id: checkboxGroup.instance.id,
    })
    handle.update()
  }
  return () => (
    <div aria-label="Team members" mix={checkboxGroup.mix.group()}>
      <table>
        <caption data-slot="visually-hidden">Team members</caption>
        <thead>
          <tr>
            <th>
              <CheckboxOption
                aria-label="Select all"
                options={{ group: () => checkboxGroup.api, parent: true }}
              >
                <Icon icon={Check} />
                <Icon icon={Minus} />
              </CheckboxOption>
            </th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {people.map((person) => (
            <tr key={person.id}>
              <td>
                <CheckboxOption
                  aria-label={`Select ${person.name}`}
                  options={{ group: () => checkboxGroup.api, value: person.id }}
                >
                  <Icon icon={Check} />
                </CheckboxOption>
              </td>
              <td>{person.name}</td>
              <td>{person.email}</td>
              <td>{person.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export { Example }
