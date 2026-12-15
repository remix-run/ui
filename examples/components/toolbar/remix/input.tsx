import { type Handle } from "remix/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const toolbar = createToolbar(handle)
  const size = createNumberInput(handle, { defaultValue: 14, min: 8, max: 72 })
  return () => (
    <div aria-label="Text" mix={toolbar}>
      <toolbar.Context>
        <div mix={size.group()}>
          <button aria-label="Decrease font size" mix={size.decrement()}>
            <Icon icon={Minus} />
          </button>
          <input aria-label="Font size" mix={size.control()} />
          <button aria-label="Increase font size" mix={size.increment()}>
            <Icon icon={Plus} />
          </button>
        </div>
        <div mix={toolbar.separator()} />
        <input aria-label="Find" placeholder="Find…" mix={toolbar.input()} />
      </toolbar.Context>
    </div>
  )
}

export { Example }
