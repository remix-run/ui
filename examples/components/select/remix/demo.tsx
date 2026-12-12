import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "commenter", label: "Commenter" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const role = createSelect(handle, {
    placeholder: "Select a role",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Role</label>
      <button mix={[field.mix.control(), role.mix.trigger()]}>
        <span mix={role.mix.value()}>
          {role.value.label || "Select a role"}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {role.content.present && (
        <div mix={role.mix.content()}>
          {roles.map(({ value, label }) => {
            const indicator = { id: value, item: value }
            return (
              <div key={value} mix={role.mix.item(value, { label })}>
                {label}
                {role.itemIndicator(indicator).present && (
                  <span mix={role.mix.itemIndicator(indicator)}>
                    <Icon icon={Check} />
                  </span>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export { Example }
