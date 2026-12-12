import type { Handle } from "@remix-run/component"
import { Preferences } from "@ui-sdk/remix/preferences"
import { createSegmentedControl } from "@ui-sdk/remix/segmented-control"
import { colorScheme } from "../color-scheme"

function ColorSchemeSwitcher(handle: Handle) {
  const options = {
    onValueChange(value: string | null) {
      if (value === "light" || value === "dark" || value === "system") {
        colorScheme.set(value)
      }
    },
  }
  const scheme = createSegmentedControl(handle, {
    ...options,
    value: colorScheme.initialState.value,
  })

  handle.queueTask(() => {
    if (handle.signal.aborted) {
      return
    }
    function sync() {
      scheme.instance.setOptions({
        ...options,
        id: scheme.instance.id,
        value: colorScheme.get().value,
      })
    }
    const unsubscribe = colorScheme.subscribe(sync)
    handle.signal.addEventListener("abort", unsubscribe, { once: true })
    sync()
  })

  return () => (
    <div aria-label="Color scheme" mix={scheme.mix.root()}>
      <span mix={scheme.mix.indicator()} />
      <button mix={scheme.mix.item("light")}>Light</button>
      <button mix={scheme.mix.item("dark")}>Dark</button>
      <button mix={scheme.mix.item("system")}>System</button>
    </div>
  )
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
