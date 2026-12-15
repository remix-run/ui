import type { Handle } from "remix/component"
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
  })
  return () => {
    const roleValue = role.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Role</label>
          <button mix={role.trigger()}>
            <span mix={roleValue}>
              {roleValue.state.label || "Select a role"}
            </span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={role.content()}>
            {roles.map(({ value, label }) => {
              const option = role.item(value, { label })
              return (
                <div key={value} mix={option}>
                  {label}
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
