import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Message</label>
        <textarea
          placeholder="Type @ and a first name…"
          mix={[field.mix.control(), menu.mix.input()]}
        />
      </div>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.list()}>
            <div mix={menu.mix.group({ id: "people" })}>
              <div mix={menu.mix.groupLabel({ id: "people" })}>People</div>
              {people.map((person) => (
                <div key={person.value} mix={menu.mix.item(person)}>
                  {person.label}
                  <span data-slot="hint">
                    {person.disabled ? "Deactivated" : `@${person.value}`}
                  </span>
                </div>
              ))}
            </div>
            <div mix={menu.mix.separator()} />
            <div
              mix={menu.mix.item({
                value: "here",
                label: "here",
                keywords: ["everyone", "channel"],
                onSelect: (_value, details) => details.insert("@here "),
              })}
            >
              <span mix={menu.mix.itemIcon()}>
                <Icon icon={Users} />
              </span>
              Notify everyone here
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
