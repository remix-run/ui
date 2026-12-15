import type { Handle } from "remix/component"
import { createSegmentedControl } from "@ui-sdk/remix/segmented-control"

function Example(handle: Handle) {
  const theme = createSegmentedControl(handle, {
    defaultValue: "system",
    disabled: true,
  })
  const period = createSegmentedControl(handle, { defaultValue: "monthly" })
  return () => (
    <div data-slot="stack">
      <div aria-label="Theme" mix={theme}>
        <span mix={theme.indicator()} />
        <button mix={theme.item("light")}>Light</button>
        <button mix={theme.item("dark")}>Dark</button>
        <button mix={theme.item("system")}>System</button>
      </div>
      <div aria-label="Billing period" mix={period}>
        <span mix={period.indicator()} />
        <button mix={period.item("monthly")}>Monthly</button>
        <button mix={period.item("yearly")}>Yearly</button>
        <button mix={period.item("lifetime", { disabled: true })}>
          Lifetime
        </button>
      </div>
    </div>
  )
}

export { Example }
