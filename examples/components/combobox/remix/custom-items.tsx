import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
        <label mix={combobox.mix.label()}>Owner</label>
        <div data-slot="row">
          <input placeholder="Search people…" mix={combobox.mix.input()} />
          <button aria-label="Show people" mix={combobox.mix.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      {combobox.content().present ? (
        <div mix={combobox.mix.content()}>
          <div mix={combobox.mix.empty()}>No people found.</div>
          <div mix={combobox.mix.list()}>
            {users.map((user) => (
              <div
                key={user.id}
                mix={combobox.mix.item({
                  value: user.username,
                  label: user.name,
                  keywords: [user.username],
                })}
              >
                <span data-slot="badge">{user.name.slice(0, 1)}</span>
                <span data-slot="stack">
                  <span>{user.name}</span>
                  <span data-slot="hint">@{user.username}</span>
                </span>
                <span data-slot="hint">{user.role}</span>
                {combobox.itemIndicator({
                  item: combobox.api.internal.keyOf(user.username),
                }).present ? (
                  <span
                    mix={combobox.mix.itemIndicator({
                      item: combobox.api.internal.keyOf(user.username),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
