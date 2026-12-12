import { useLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { on, type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  let value: string | null = "2026-11-02"
  function setValue(next: typeof value) {
    value = next
    update()
  }
  const field = createField(handle)
  const dateInputOptions = () =>
    ({
      value,
      onValueChange: (next) => {
        setValue(next)
        log(`Due date ${next ?? "empty"}`)
      },
    }) satisfies NonNullable<Parameters<typeof createDateInput>[1]>
  const dateInput = createDateInput(handle, {
    ...dateInputOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    dateInput.instance.setOptions({
      ...dateInputOptions(),
      id: dateInput.instance.id,
    })
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            setValue(null)
          })}
        >
          Clear
        </button>
      </div>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Due date</label>
        <div mix={[field.mix.control(), dateInput.mix.root()]}>
          {dateInput.root.segments.map((segment) => {
            const mix = dateInput.mix.segment({ segment, id: segment.key })
            return segment.editable ? (
              <input key={segment.key} mix={mix} />
            ) : (
              <span key={segment.key} mix={mix}>
                {segment.text}
              </span>
            )
          })}
          <input mix={dateInput.mix.hiddenInput()} />
        </div>
      </div>
    </div>
  )
}

export { Example }
