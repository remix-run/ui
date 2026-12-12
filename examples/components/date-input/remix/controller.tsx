import {
  createDateInputController,
  createDateInput,
} from "@ui-sdk/remix/date-input"
import { createField } from "@ui-sdk/remix/field"
import { on, type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const publish = createDateInputController()
  const field = createField(handle)
  const dateInput = createDateInput(handle, {
    controller: publish,
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            publish.setValue("2026-12-25")
          })}
        >
          Christmas
        </button>
        <button
          type="button"
          mix={on("click", () => {
            publish.focus("year")
          })}
        >
          Edit Year
        </button>
        <button
          type="button"
          mix={on("click", () => {
            publish.clear()
          })}
        >
          Clear
        </button>
      </div>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Publish on</label>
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
