import { on, type Handle } from "@remix-run/component"
import { createToggle } from "@ui-sdk/remix/toggle"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { Bold, Italic, Link, Underline } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const styles = [
  { label: "Bold", icon: Bold },
  { label: "Italic", icon: Italic },
  { label: "Underline", icon: Underline },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const toolbar = createToolbar(handle)
  const toggles = styles.map(({ label, icon }) => ({
    label,
    icon,
    toggle: createToggle(handle, {
      onPressedChange: (pressed) => log(`${label} ${pressed ? "on" : "off"}`),
    }),
  }))

  return () => (
    <div aria-label="Formatting" mix={toolbar.mix.root()}>
      {toggles.map(({ label, icon, toggle }) => (
        <button
          key={label}
          aria-label={label}
          mix={[toolbar.mix.button(), toggle.mix.root()]}
        >
          <span mix={toggle.mix.icon()}>
            <Icon icon={icon} />
          </span>
        </button>
      ))}
      <div mix={toolbar.mix.separator()} />
      <button
        aria-label="Insert link"
        mix={[toolbar.mix.button(), on("click", () => log("Insert link"))]}
      >
        <Icon icon={Link} />
      </button>
    </div>
  )
}

export { Example }
