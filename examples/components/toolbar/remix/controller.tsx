import { on, type Handle } from "@remix-run/component"
import { createToolbar, createToolbarController } from "@ui-sdk/remix/toolbar"
import { useShortcut } from "@ui-sdk/remix/shortcuts"
import { Bold, Italic, Link } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = useLog(handle)
  const controller = createToolbarController()
  const toolbar = createToolbar(handle, { controller })
  useShortcut(handle, "alt+f10", () => controller.focus(), {
    allowInInput: true,
  })
  const actions = [
    { label: "Bold", icon: Bold },
    { label: "Italic", icon: Italic },
    { label: "Insert link", icon: Link },
  ]
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" mix={on("click", () => controller.focus())}>
          Focus Toolbar
        </button>
      </div>
      <div aria-label="Notes formatting" mix={toolbar.mix.root()}>
        {actions.map(({ label, icon }) => (
          <button
            key={label}
            aria-label={label}
            mix={[toolbar.mix.button(), on("click", () => log(label))]}
          >
            <Icon icon={icon} />
          </button>
        ))}
      </div>
      <textarea aria-label="Notes" placeholder="Type, then press Alt+F10" />
    </div>
  )
}

export { Example }
