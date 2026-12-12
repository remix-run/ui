import { label } from "@ui-sdk/remix/label"
import { createRadioGroup } from "@ui-sdk/remix/radio"
import { type Handle } from "@remix-run/component"

const speeds = [
  { value: "standard", label: "Standard" },
  { value: "express", label: "Express" },
  { value: "overnight", label: "Overnight" },
]
function Example(handle: Handle) {
  const radioGroup = createRadioGroup(handle, {
    defaultValue: "standard",
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <label for="shipping-speed" mix={label()}>
        Shipping speed
      </label>
      <div id="shipping-speed" mix={radioGroup.mix.group()}>
        {speeds.map((speed) => (
          <label key={speed.value} mix={label()}>
            <button mix={radioGroup.mix.root({ value: speed.value })}>
              {radioGroup.indicator({ value: speed.value }).present ? (
                <span mix={radioGroup.mix.indicator({ value: speed.value })} />
              ) : null}
            </button>
            {speed.label}
          </label>
        ))}
      </div>
    </div>
  )
}

export { Example }
