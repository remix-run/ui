import { on, type Handle } from "remix/component"
import { createToggle } from "@ui-sdk/remix/toggle"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { Bold, Italic, Link, Underline, type IconNode } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

type Style = { label: string; icon: IconNode }

const styles: Style[] = [
  { label: "Bold", icon: Bold },
  { label: "Italic", icon: Italic },
  { label: "Underline", icon: Underline },
]

function StyleToggle(
  handle: Handle<{ item: Style; onToggle: (pressed: boolean) => void }>
) {
  const toggle = createToggle(handle, {
    onPressedChange: handle.props.onToggle,
  })
  return () => (
    <button aria-label={handle.props.item.label} mix={toggle}>
      <span mix={toggle.icon()}>
        <Icon icon={handle.props.item.icon} />
      </span>
    </button>
  )
}

function Example(handle: Handle) {
  const log = getLog(handle)
  const toolbar = createToolbar(handle)

  return () => (
    <div aria-label="Formatting" mix={toolbar}>
      <toolbar.Context>
        {styles.map((item) => (
          <StyleToggle
            key={item.label}
            item={item}
            onToggle={(pressed) =>
              log(`${item.label} ${pressed ? "on" : "off"}`)
            }
          />
        ))}
        <div mix={toolbar.separator()} />
        <button
          aria-label="Insert link"
          mix={[toolbar.button(), on("click", () => log("Insert link"))]}
        >
          <Icon icon={Link} />
        </button>
      </toolbar.Context>
    </div>
  )
}

export { Example }
