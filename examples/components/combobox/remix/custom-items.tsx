import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const users = [
  { id: 1, name: "Hollis Grant", username: "hollis", role: "Owner" },
  { id: 2, name: "Inès Moreau", username: "ines", role: "Admin" },
  { id: 3, name: "Kofi Mensah", username: "kofi", role: "Member" },
  { id: 4, name: "Wren Takahashi", username: "wren", role: "Member" },
  { id: 5, name: "Tomasz Wójcik", username: "tomasz", role: "Guest" },
]
function Example(handle: Handle) {
  const combobox = createCombobox(handle)
  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.label()}>Owner</label>
        <div data-slot="row">
          <input placeholder="Search people…" mix={combobox.input()} />
          <button aria-label="Show people" mix={combobox.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      <div mix={combobox.content()}>
        <div mix={combobox.empty()}>No people found.</div>
        <div mix={combobox.list()}>
          {users.map((user) => {
            const option = combobox.item({
              value: user.username,
              label: user.name,
              keywords: [user.username],
            })
            return (
              <div key={user.id} mix={option}>
                <span data-slot="badge">{user.name.slice(0, 1)}</span>
                <span data-slot="stack">
                  <span>{user.name}</span>
                  <span data-slot="hint">@{user.username}</span>
                </span>
                <span data-slot="hint">{user.role}</span>
                <span mix={option.indicator()}>
                  <Icon icon={Check} />
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

export { Example }
