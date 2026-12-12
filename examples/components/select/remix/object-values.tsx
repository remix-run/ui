import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

type Member = { id: number; name: string; email: string }

const members: Member[] = [
  { id: 1, name: "Hollis Grant", email: "hollis@example.com" },
  { id: 2, name: "Inès Moreau", email: "ines@example.com" },
  { id: 3, name: "Kofi Mensah", email: "kofi@example.com" },
  { id: 4, name: "Wren Takahashi", email: "wren@example.com" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const select = createSelect(handle, {
    items: members,
    defaultValue: { ...members[1] },
    onValueChange: (member) =>
      log(`Submits assignee=${member ? (member as Member).id : ""}`),
    name: "assignee",
    itemToValue: (member: Member) => String(member.id),
    itemToLabel: (member: Member) => member.name,
    isItemEqualToValue: (item: Member, value: Member) => item.id === value.id,
    placeholder: "Unassigned",
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Assignee</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>
          {select.value.label || "Unassigned"}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {members.map((member) => (
            <div
              key={member.id}
              mix={select.mix.item({ value: member, label: member.name })}
            >
              <span data-slot="stack">
                {member.name}
                <span data-slot="hint">{member.email}</span>
              </span>
              {select.itemIndicator({
                id: String(member.id),
                item: String(member.id),
              }).present && (
                <span
                  mix={select.mix.itemIndicator({
                    id: String(member.id),
                    item: String(member.id),
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      {select.formInput.present && <textarea mix={select.mix.formInput()} />}
    </div>
  )
}

export { Example }
