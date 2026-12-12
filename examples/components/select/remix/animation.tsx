import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "commenter", label: "Commenter" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const select = createSelect(handle, {
    items: roles,
    defaultValue: "editor",
    onOpenChangeComplete: (open) =>
      log(open ? "Finished opening" : "Finished closing"),
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Role</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>{select.value.label}</span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {roles.map((item) => (
            <div
              key={item.value}
              mix={select.mix.item({ value: item.value, label: item.label })}
            >
              {item.label}
              {select.itemIndicator({
                id: item.value,
                item: item.value,
                keepMounted: true,
              }).present && (
                <span
                  mix={select.mix.itemIndicator({
                    id: item.value,
                    item: item.value,
                    keepMounted: true,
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
