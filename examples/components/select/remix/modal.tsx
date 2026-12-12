import { type Handle, on } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const statuses = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
]

const modes = [
  { value: "pointer", label: "Pointer" },
  { value: true, label: "Modal" },
  { value: false, label: "Non-modal" },
] as const

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  let modal: boolean | "pointer" = "pointer"
  const options = () => ({ items: statuses, modal, defaultValue: "todo" })
  function setModal(next: boolean | "pointer") {
    modal = next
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
        {modes.map((mode) => (
          <button
            type="button"
            key={mode.label}
            aria-pressed={mode.value === modal}
            mix={on("click", () => setModal(mode.value))}
          >
            {mode.label}
          </button>
        ))}
      </div>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Status</label>
        <button mix={[field.mix.control(), select.mix.trigger()]}>
          <span mix={select.mix.value()}>{select.value.label}</span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content.present && (
          <div mix={select.mix.content()}>
            {statuses.map((item) => (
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
      <button type="button" mix={on("click", () => log("Pressed Save Draft"))}>
        Save Draft
      </button>
    </div>
  )
}

export { Example }
