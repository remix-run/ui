import { type Handle, on } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect, createSelectController } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"
const statuses = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const status = createSelectController<string>()
  const select = createSelect(handle, {
    items: statuses,
    controller: status,
    placeholder: "Select a status",
    onChange: () => handle.update(),
  })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", async () => {
            const { reason } = await status.open()
            log(`Closed by ${reason}, with ${status.getValue() ?? "nothing"}`)
          })}
        >
          Open and Wait
        </button>
        <button
          type="button"
          mix={on("click", () => {
            status.setValue("done")
          })}
        >
          Mark Done
        </button>
        <button
          type="button"
          mix={on("click", () => {
            status.clear()
          })}
        >
          Clear
        </button>
        <button type="button" mix={on("click", () => status.focus())}>
          Focus
        </button>
      </div>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Status</label>
        <button mix={[field.mix.control(), select.mix.trigger()]}>
          <span mix={select.mix.value()}>
            {select.value.label || select.state.placeholder}
          </span>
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
    </div>
  )
}

export { Example }
