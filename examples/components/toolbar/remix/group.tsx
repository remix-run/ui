import { on, type Handle } from "remix/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { Clipboard, Copy, Redo, Scissors, Undo } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = getLog(handle)
  const toolbar = createToolbar(handle)
  const clipboard = toolbar.group()
  const history = toolbar.group({ disabled: true })
  const actions = [
    { label: "Cut", icon: Scissors },
    { label: "Copy", icon: Copy },
    { label: "Paste", icon: Clipboard },
  ]
  return () => (
    <div aria-label="Edit" mix={toolbar}>
      <div aria-label="Clipboard" mix={clipboard}>
        {actions.map(({ label, icon }) => (
          <button
            key={label}
            aria-label={label}
            mix={[clipboard.button(), on("click", () => log(label))]}
          >
            <Icon icon={icon} />
          </button>
        ))}
      </div>
      <div mix={toolbar.separator()} />
      <div aria-label="History" mix={history}>
        <button aria-label="Undo" mix={history.button()}>
          <Icon icon={Undo} />
        </button>
        <button aria-label="Redo" mix={history.button()}>
          <Icon icon={Redo} />
        </button>
      </div>
    </div>
  )
}

export { Example }
