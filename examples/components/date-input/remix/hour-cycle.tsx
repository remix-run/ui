import { createField } from "@ui-sdk/remix/field"
import { createTimeInput } from "@ui-sdk/remix/time-input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const twelveField = createField(handle)
  const twelve = createTimeInput(handle, {
    hourCycle: 12,
    defaultValue: "18:45",
  })
  const twentyFourField = createField(handle)
  const twentyFour = createTimeInput(handle, {
    hourCycle: 24,
    defaultValue: "18:45",
  })
  const secondsField = createField(handle)
  const seconds = createTimeInput(handle, {
    granularity: "second",
    hourCycle: 24,
    defaultValue: "18:45:30",
  })
  return () => {
    const twelveRoot = twelve.root()
    const twentyFourRoot = twentyFour.root()
    const secondsRoot = seconds.root()
    return (
      <div data-slot="stack">
        <div mix={twelveField}>
          <twelveField.Context>
            <label mix={twelveField.label()}>12-hour clock</label>
            <div mix={twelveRoot}>
              {twelveRoot.state.segments.map((segment) => {
                const mix = twelve.segment({ segment })
                return segment.editable ? (
                  <input key={segment.key} mix={mix} />
                ) : (
                  <span key={segment.key} mix={mix}>
                    {segment.text}
                  </span>
                )
              })}
              <twelve.FormInput />
            </div>
          </twelveField.Context>
        </div>
        <div mix={twentyFourField}>
          <twentyFourField.Context>
            <label mix={twentyFourField.label()}>24-hour clock</label>
            <div mix={twentyFourRoot}>
              {twentyFourRoot.state.segments.map((segment) => {
                const mix = twentyFour.segment({ segment })
                return segment.editable ? (
                  <input key={segment.key} mix={mix} />
                ) : (
                  <span key={segment.key} mix={mix}>
                    {segment.text}
                  </span>
                )
              })}
              <twentyFour.FormInput />
            </div>
          </twentyFourField.Context>
        </div>
        <div mix={secondsField}>
          <secondsField.Context>
            <label mix={secondsField.label()}>With seconds</label>
            <div mix={secondsRoot}>
              {secondsRoot.state.segments.map((segment) => {
                const mix = seconds.segment({ segment })
                return segment.editable ? (
                  <input key={segment.key} mix={mix} />
                ) : (
                  <span key={segment.key} mix={mix}>
                    {segment.text}
                  </span>
                )
              })}
              <seconds.FormInput />
            </div>
          </secondsField.Context>
        </div>
      </div>
    )
  }
}

export { Example }
