import { type Handle } from "@remix-run/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { createToggle } from "@ui-sdk/remix/toggle"
import { Bold, Italic, Link } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const toolbar = createToolbar(handle)
  const bold = createToggle(handle, {
    toolbar: () => toolbar.api.internal.scope,
  })
  const italic = createToggle(handle, {
    toolbar: () => toolbar.api.internal.scope,
  })
  return () => (
    <div dir="rtl" aria-label="تنسيق" mix={toolbar.mix.root()}>
      <button aria-label="غامق" mix={bold.mix.root()}>
        <span mix={bold.mix.icon()}>
          <Icon icon={Bold} />
        </span>
      </button>
      <button aria-label="مائل" mix={italic.mix.root()}>
        <span mix={italic.mix.icon()}>
          <Icon icon={Italic} />
        </span>
      </button>
      <div mix={toolbar.mix.separator()} />
      <button aria-label="إدراج رابط" mix={toolbar.mix.button()}>
        <Icon icon={Link} />
      </button>
    </div>
  )
}

export { Example }
