import { type Handle, on } from "@remix-run/component"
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
  { value: "owner", label: "Owner" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  let value: string | null = "viewer"
  let open = false
  const options = () => ({
    items: roles,
    value,
    open,
    onValueChange(next: unknown) {
      value = next as string | null
      log(`value: ${value}`)
      sync()
    },
    onOpenChange(next: boolean) {
      open = next
      log(`open: ${next}`)
      sync()
    },
  })
  function sync() {
    select.instance.setOptions({ ...options(), id: select.instance.id })
    handle.update()
  }
  const select = createSelect(handle, {
    ...options(),
    onChange: () => handle.update(),
  })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            value = "editor"
            sync()
          })}
        >
          Set Editor
        </button>
        <button
          type="button"
          mix={on("click", () => {
            open = true
            sync()
          })}
        >
          Open Select
        </button>
      </div>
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
                }).present && (
                  <span
                    mix={select.mix.itemIndicator({
                      id: item.value,
                      item: item.value,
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
    </div>
  )
}

export { Example }
