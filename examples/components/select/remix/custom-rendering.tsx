import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Reviewer</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>
          {
            <>
              <span data-slot="badge">{select.value.label.slice(0, 1)}</span>
              {select.value.label}
            </>
          }
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {members.map((member) => (
            <div
              key={member.value}
              mix={select.mix.item({
                value: member.value,
                label: member.name,
                disabled: member.value === "wren",
              })}
            >
              <span data-slot="badge">{member.name.slice(0, 1)}</span>
              <span data-slot="stack">
                {member.name}
                <span data-slot="hint">
                  {member.value === "wren" ? "Out of office" : member.email}
                </span>
              </span>
              {select.itemIndicator({
                id: member.value,
                item: member.value,
              }).present && (
                <span
                  mix={select.mix.itemIndicator({
                    id: member.value,
                    item: member.value,
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export { Example }
