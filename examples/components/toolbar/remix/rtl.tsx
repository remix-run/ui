import { type Handle } from "remix/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { createToggle } from "@ui-sdk/remix/toggle"
import { Bold, Italic, Link, type IconNode } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function StyleToggle(handle: Handle<{ label: string; icon: IconNode }>) {
  const toggle = createToggle(handle)
  return () => (
    <button aria-label={handle.props.label} mix={toggle}>
      <span mix={toggle.icon()}>
        <Icon icon={handle.props.icon} />
      </span>
    </button>
  )
}

function Example(handle: Handle) {
  const toolbar = createToolbar(handle)
  return () => (
    <div dir="rtl" aria-label="تنسيق" mix={toolbar}>
      <toolbar.Context>
        <StyleToggle label="غامق" icon={Bold} />
        <StyleToggle label="مائل" icon={Italic} />
        <div mix={toolbar.separator()} />
        <button aria-label="إدراج رابط" mix={toolbar.button()}>
          <Icon icon={Link} />
        </button>
      </toolbar.Context>
    </div>
  )
}

export { Example }
