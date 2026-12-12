import type { Handle } from "@remix-run/component"
import { createSegmentedControl } from "@ui-sdk/remix/segmented-control"

function Example(handle: Handle) {
  const theme = createSegmentedControl(handle, {
    defaultValue: "system",
    disabled: true,
  })
  const period = createSegmentedControl(handle, { defaultValue: "monthly" })
  return () => (
    <div data-slot="stack">
      <div aria-label="Theme" mix={theme.mix.root()}>
        <span mix={theme.mix.indicator()} />
        <button mix={theme.mix.item("light")}>Light</button>
        <button mix={theme.mix.item("dark")}>Dark</button>
        <button mix={theme.mix.item("system")}>System</button>
      </div>
      <div aria-label="Billing period" mix={period.mix.root()}>
        <span mix={period.mix.indicator()} />
        <button mix={period.mix.item("monthly")}>Monthly</button>
        <button mix={period.mix.item("yearly")}>Yearly</button>
        <button mix={period.mix.item("lifetime", { disabled: true })}>
          Lifetime
        </button>
      </div>
    </div>
  )
}

export { Example }
