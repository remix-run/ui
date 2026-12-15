import { Check, Minus } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createCheckboxGroup, createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, type Handle } from "remix/component"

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
    value?: string
    parent?: boolean
    "aria-label"?: string
    children?: RemixNode
  }>
) {
  const checkbox = createCheckbox(handle, {
    value: handle.props.value,
    parent: handle.props.parent,
  })
  return () => (
    <>
      <button aria-label={handle.props["aria-label"]} mix={checkbox}>
        <span mix={checkbox.indicator()}>{handle.props.children}</span>
      </button>
      <checkbox.FormInput />
    </>
  )
}
function Example(handle: Handle) {
  const log = getLog(handle)
  let selected = ["hollis"]

  const group = createCheckboxGroup(handle, {
    value: selected,
    onValueChange: (next) => {
      selected = next
      handle.update()
      log(`${next.length} of ${people.length} selected`)
    },
    allValues: people.map((person) => person.id),
  })
  return () => {
    group.setOptions({ value: selected })
    return (
      <div aria-label="Team members" mix={group.group()}>
        <group.Context>
          <table>
            <caption data-slot="visually-hidden">Team members</caption>
            <thead>
              <tr>
                <th>
                  <CheckboxOption aria-label="Select all" parent>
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
                      value={person.id}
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
        </group.Context>
      </div>
    )
  }
}

export { Example }
