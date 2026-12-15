import type { Handle } from "remix/component"
import { Preferences, bindPreference } from "@ui-sdk/remix/preferences"
import { createSegmentedControl } from "@ui-sdk/remix/segmented-control"
import { colorScheme } from "../color-scheme"

function ColorSchemeSwitcher(handle: Handle) {
  const preference = bindPreference(handle, colorScheme)
  const scheme = createSegmentedControl(handle, {
    value: preference.state.value,
    onValueChange(value) {
      if (value === "light" || value === "dark" || value === "system") {
        colorScheme.set(value)
      }
    },
  })

  return () => {
    scheme.setOptions({ value: preference.state.value })
    return (
      <div aria-label="Color scheme" mix={scheme}>
        <span mix={scheme.indicator()} />
        <button mix={scheme.item("light")}>Light</button>
        <button mix={scheme.item("dark")}>Dark</button>
        <button mix={scheme.item("system")}>System</button>
      </div>
    )
  }
}

function Example() {
  return () => (
    <Preferences preferences={[colorScheme]}>
      <div data-slot="appearance">
        <div data-slot="appearance-text">
          <p data-slot="appearance-title">Appearance</p>
          <p data-slot="appearance-description">
            Pick a color scheme, or follow your system.
          </p>
        </div>
        <ColorSchemeSwitcher />
      </div>
    </Preferences>
  )
}

export { Example }
