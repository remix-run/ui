import { type Handle } from "@remix-run/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const toolbar = createToolbar(handle)
  const size = createNumberInput(handle, { defaultValue: 14, min: 8, max: 72 })
  return () => (
    <div aria-label="Text" mix={toolbar.mix.root()}>
      <div mix={size.mix.group()}>
        <button aria-label="Decrease font size" mix={size.mix.decrement()}>
          <Icon icon={Minus} />
        </button>
        <input
          aria-label="Font size"
          mix={[toolbar.mix.input(), size.mix.control()]}
        />
        <button aria-label="Increase font size" mix={size.mix.increment()}>
          <Icon icon={Plus} />
        </button>
      </div>
      <div mix={toolbar.mix.separator()} />
      <input aria-label="Find" placeholder="Find…" mix={toolbar.mix.input()} />
    </div>
  )
}

export { Example }
