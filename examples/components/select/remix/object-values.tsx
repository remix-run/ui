import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

type Member = { id: number; name: string; email: string }

const members: Member[] = [
  { id: 1, name: "Hollis Grant", email: "hollis@example.com" },
  { id: 2, name: "Inès Moreau", email: "ines@example.com" },
  { id: 3, name: "Kofi Mensah", email: "kofi@example.com" },
  { id: 4, name: "Wren Takahashi", email: "wren@example.com" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const select = createSelect(handle, {
    defaultValue: { ...members[1] },
    onValueChange: (member) =>
      log(`Submits assignee=${member ? member.id : ""}`),
    name: "assignee",
    itemToValue: (member) => String(member.id),
    itemToLabel: (member) => member.name,
    isItemEqualToValue: (item, value) => item.id === value.id,
    placeholder: "Unassigned",
  })

  return () => {
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Assignee</label>
          <button mix={select.trigger()}>
            <span mix={value}>{value.state.label || "Unassigned"}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {members.map((member) => {
              const option = select.item({ value: member, label: member.name })
              return (
                <div key={member.id} mix={option}>
                  <span data-slot="stack">
                    {member.name}
                    <span data-slot="hint">{member.email}</span>
                  </span>
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
          <select.FormInput />
        </field.Context>
      </div>
    )
  }
}

export { Example }
