import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"
import { Icon } from "../../../shared/remix/icon"
import { Users } from "lucide"

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik", disabled: true },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const menu = createTriggerMenu(handle, {
    triggers: [
      {
        char: "@",
        spaces: 2,
        maxLength: 30,
        pattern: /[\p{L}.'-]/u,
        filter: "startsWith",
        insert: (item) => `@${item.label.split(" ")[0]} `,
      },
    ],
  })
  return () => {
    const peopleGroup = menu.group({ id: "people" })
    const option = menu.item({
      value: "here",
      label: "here",
      keywords: ["everyone", "channel"],
      onSelect: (_value, details) => details.insert("@here "),
    })
    return (
      <>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Message</label>
            <textarea
              placeholder="Type @ and a first name…"
              mix={menu.input()}
            />
          </field.Context>
        </div>
        <div mix={menu.content()}>
          <div mix={menu.list()}>
            <div mix={peopleGroup}>
              <div mix={peopleGroup.label()}>People</div>
              {people.map((person) => (
                <div key={person.value} mix={peopleGroup.item(person)}>
                  {person.label}
                  <span data-slot="hint">
                    {person.disabled ? "Deactivated" : `@${person.value}`}
                  </span>
                </div>
              ))}
            </div>
            <div mix={menu.separator()} />
            <div mix={option}>
              <span mix={option.icon()}>
                <Icon icon={Users} />
              </span>
              Notify everyone here
            </div>
          </div>
        </div>
      </>
    )
  }
}

export { Example }
