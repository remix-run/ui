import { type Handle } from "@remix-run/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Check, ChevronDown, ChevronUp, Search } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const users = [
  { id: 1, name: "Hollis Grant", username: "hollis", role: "Owner" },
  { id: 2, name: "Inès Moreau", username: "ines", role: "Admin" },
  { id: 3, name: "Kofi Mensah", username: "kofi", role: "Member" },
  { id: 4, name: "Wren Takahashi", username: "wren", role: "Member" },
  { id: 5, name: "Tomasz Wójcik", username: "tomasz", role: "Guest" },
]

function Example(handle: Handle) {
  const combobox = createCombobox(handle, { onChange: () => handle.update() })

  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Assignee</label>
        <div data-slot="row">
          <div data-slot="row">
            <Icon icon={Search} />
            <input placeholder="Search people…" mix={combobox.mix.input()} />
          </div>
          <button aria-label="Show people" mix={combobox.mix.trigger()}>
            <Icon icon={combobox.trigger.open ? ChevronUp : ChevronDown} />
          </button>
        </div>
      </div>
      {combobox.content.present && (
        <div mix={combobox.mix.content()}>
          <div mix={combobox.mix.empty()}>No one by that name.</div>
          <div mix={combobox.mix.list()}>
            {users.map((user) => {
              const part = {
                value: user.username,
                label: user.name,
                keywords: [user.username],
              }
              const item = combobox.item(part)
              return (
                <div key={user.id} mix={combobox.mix.item(part)}>
                  <span data-slot="badge">{user.name.slice(0, 1)}</span>
                  <span data-slot="stack">
                    {user.name}
                    <span data-slot="hint">@{user.username}</span>
                  </span>
                  {item.selected ? (
                    <Icon icon={Check} />
                  ) : item.highlighted ? (
                    <kbd data-slot="kbd">Enter</kbd>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
