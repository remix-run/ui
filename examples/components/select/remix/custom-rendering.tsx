import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const members = [
  { value: "hollis", name: "Hollis Grant", email: "hollis@example.com" },
  { value: "ines", name: "Inès Moreau", email: "ines@example.com" },
  { value: "kofi", name: "Kofi Mensah", email: "kofi@example.com" },
  { value: "wren", name: "Wren Takahashi", email: "wren@example.com" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: members.map(({ value, name }) => ({ value, label: name })),
    defaultValue: "hollis",
  })

  return () => {
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Reviewer</label>
          <button mix={select.trigger()}>
            <span mix={value}>
              <span data-slot="badge">{value.state.label.slice(0, 1)}</span>
              {value.state.label}
            </span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {members.map((member) => {
              const option = select.item({
                value: member.value,
                label: member.name,
                disabled: member.value === "wren",
              })
              return (
                <div key={member.value} mix={option}>
                  <span data-slot="badge">{member.name.slice(0, 1)}</span>
                  <span data-slot="stack">
                    {member.name}
                    <span data-slot="hint">
                      {member.value === "wren" ? "Out of office" : member.email}
                    </span>
                  </span>
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
