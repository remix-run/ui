import { createLabel } from "@ui-sdk/remix/label"
import { createRadioGroup } from "@ui-sdk/remix/radio"
import { type Handle } from "remix/component"

const speeds = [
  { value: "standard", label: "Standard" },
  { value: "express", label: "Express" },
  { value: "overnight", label: "Overnight" },
]
function Example(handle: Handle) {
  const heading = createLabel(handle)
  const speedLabels = speeds.map(() => createLabel(handle))
  const radioGroup = createRadioGroup(handle, {
    defaultValue: "standard",
  })
  return () => (
    <div data-slot="stack">
      <label for="shipping-speed" mix={heading}>
        Shipping speed
      </label>
      <div id="shipping-speed" mix={radioGroup.group()}>
        {speeds.map((speed, index) => {
          return (
            <label key={speed.value} mix={speedLabels[index]!}>
              <button mix={radioGroup.root({ value: speed.value })}>
                <span
                  mix={radioGroup.indicator({
                    value: speed.value,
                  })}
                />
              </button>
              {speed.label}
            </label>
          )
        })}
      </div>
    </div>
  )
}

export { Example }
