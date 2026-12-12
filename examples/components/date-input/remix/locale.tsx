import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const dateInput = createDateInput(handle, {
    locale: "en-GB",
    defaultValue: "2026-11-02",
    onChange: () => handle.update(),
  })
  const field1 = createField(handle)
  const dateInput2 = createDateInput(handle, {
    locale: "de-DE",
    defaultValue: "2026-11-02",
    onChange: () => handle.update(),
  })
  const field3 = createField(handle)
  const dateInput4 = createDateInput(handle, {
    locale: "ja-JP",
    defaultValue: "2026-11-02",
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Date (en-GB)</label>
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
      <div mix={field1.mix.root()}>
        <label mix={field1.mix.label()}>Datum (de-DE)</label>
        <div mix={[field1.mix.control(), dateInput2.mix.root()]}>
          {dateInput2.root.segments.map((segment) => {
            const mix = dateInput2.mix.segment({ segment, id: segment.key })
            return segment.editable ? (
              <input key={segment.key} mix={mix} />
            ) : (
              <span key={segment.key} mix={mix}>
                {segment.text}
              </span>
            )
          })}
          <input mix={dateInput2.mix.hiddenInput()} />
        </div>
      </div>
      <div mix={field3.mix.root()}>
        <label mix={field3.mix.label()}>日付 (ja-JP)</label>
        <div mix={[field3.mix.control(), dateInput4.mix.root()]}>
          {dateInput4.root.segments.map((segment) => {
            const mix = dateInput4.mix.segment({ segment, id: segment.key })
            return segment.editable ? (
              <input key={segment.key} mix={mix} />
            ) : (
              <span key={segment.key} mix={mix}>
                {segment.text}
              </span>
            )
          })}
          <input mix={dateInput4.mix.hiddenInput()} />
        </div>
      </div>
    </div>
  )
}

export { Example }
