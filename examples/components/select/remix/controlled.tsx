import { type Handle, on } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "commenter", label: "Commenter" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
  { value: "owner", label: "Owner" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  let value: string | null = "viewer"
  let open = false

  const select = createSelect(handle, {
    items: roles,
    value,
    open,
    onValueChange(next) {
      value = next
      log(`value: ${value}`)
      handle.update()
    },
    onOpenChange(next) {
      open = next
      log(`open: ${next}`)
      handle.update()
    },
  })

  return () => {
    select.setOptions({ value, open })
    const selectValue = select.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              value = "editor"
              handle.update()
            })}
          >
            Set Editor
          </button>
          <button
            type="button"
            mix={on("click", () => {
              open = true
              handle.update()
            })}
          >
            Open Select
          </button>
        </div>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Role</label>
            <button mix={select.trigger()}>
              <span mix={selectValue}>{selectValue.state.label}</span>
              <Icon icon={ChevronDown} />
            </button>
            <div mix={select.content()}>
              {roles.map((item) => {
                const option = select.item({
                  value: item.value,
                  label: item.label,
                })
                return (
                  <div key={item.value} mix={option}>
                    {item.label}
                    <span mix={option.indicator()}>
                      <Icon icon={Check} />
                    </span>
                  </div>
                )
              })}
            </div>
          </field.Context>
        </div>
      </div>
    )
  }
}

export { Example }
