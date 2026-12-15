import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const britishField = createField(handle)
  const british = createDateInput(handle, {
    locale: "en-GB",
    defaultValue: "2026-11-02",
  })
  const germanField = createField(handle)
  const german = createDateInput(handle, {
    locale: "de-DE",
    defaultValue: "2026-11-02",
  })
  const japaneseField = createField(handle)
  const japanese = createDateInput(handle, {
    locale: "ja-JP",
    defaultValue: "2026-11-02",
  })
  return () => {
    const britishRoot = british.root()
    const germanRoot = german.root()
    const japaneseRoot = japanese.root()
    return (
      <div data-slot="stack">
        <div mix={britishField}>
          <britishField.Context>
            <label mix={britishField.label()}>Date (en-GB)</label>
            <div mix={britishRoot}>
              {britishRoot.state.segments.map((segment) => {
                const mix = british.segment({ segment })
                return segment.editable ? (
                  <input key={segment.key} mix={mix} />
                ) : (
                  <span key={segment.key} mix={mix}>
                    {segment.text}
                  </span>
                )
              })}
              <british.FormInput />
            </div>
          </britishField.Context>
        </div>
        <div mix={germanField}>
          <germanField.Context>
            <label mix={germanField.label()}>Datum (de-DE)</label>
            <div mix={germanRoot}>
              {germanRoot.state.segments.map((segment) => {
                const mix = german.segment({ segment })
                return segment.editable ? (
                  <input key={segment.key} mix={mix} />
                ) : (
                  <span key={segment.key} mix={mix}>
                    {segment.text}
                  </span>
                )
              })}
              <german.FormInput />
            </div>
          </germanField.Context>
        </div>
        <div mix={japaneseField}>
          <japaneseField.Context>
            <label mix={japaneseField.label()}>日付 (ja-JP)</label>
            <div mix={japaneseRoot}>
              {japaneseRoot.state.segments.map((segment) => {
                const mix = japanese.segment({ segment })
                return segment.editable ? (
                  <input key={segment.key} mix={mix} />
                ) : (
                  <span key={segment.key} mix={mix}>
                    {segment.text}
                  </span>
                )
              })}
              <japanese.FormInput />
            </div>
          </japaneseField.Context>
        </div>
      </div>
    )
  }
}

export { Example }
