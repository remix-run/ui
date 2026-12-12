import { on, type Handle } from "@remix-run/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { Clipboard, Copy, Redo, Scissors, Undo } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = useLog(handle)
  const toolbar = createToolbar(handle)
  const clipboard = [
    { label: "Cut", icon: Scissors },
    { label: "Copy", icon: Copy },
    { label: "Paste", icon: Clipboard },
  ]
  return () => (
    <div aria-label="Edit" mix={toolbar.mix.root()}>
      <div aria-label="Clipboard" mix={toolbar.mix.group()}>
        {clipboard.map(({ label, icon }) => (
          <button
            key={label}
            aria-label={label}
            mix={[toolbar.mix.button(), on("click", () => log(label))]}
          >
            <Icon icon={icon} />
          </button>
        ))}
      </div>
      <div mix={toolbar.mix.separator()} />
      <div aria-label="History" mix={toolbar.mix.group({ disabled: true })}>
        <button
          aria-label="Undo"
          mix={toolbar.mix.button({ groupDisabled: true })}
        >
          <Icon icon={Undo} />
        </button>
        <button
          aria-label="Redo"
          mix={toolbar.mix.button({ groupDisabled: true })}
        >
          <Icon icon={Redo} />
        </button>
      </div>
    </div>
  )
}

export { Example }
