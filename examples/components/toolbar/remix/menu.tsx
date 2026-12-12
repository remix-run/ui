import { on, type Handle } from "@remix-run/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { createMenu } from "@ui-sdk/remix/menu"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = useLog(handle)
  const toolbar = createToolbar(handle)
  const menu = createMenu(handle, {
    onPresent: () => handle.update(),
    onAction: (value) => log(`Shared by ${value}`),
  })
  return () => (
    <div aria-label="Document" mix={toolbar.mix.root()}>
      <button mix={[toolbar.mix.button(), on("click", () => log("Saved"))]}>
        Save
      </button>
      <button mix={[toolbar.mix.button(), menu.mix.trigger()]}>
        Share <Icon icon={ChevronDown} />
      </button>
      {menu.content.present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.item("email")}>Email</div>
          <div mix={menu.mix.item("link")}>Copy Link</div>
        </div>
      )}
      <button mix={[toolbar.mix.button(), on("click", () => log("Printed"))]}>
        Print
      </button>
    </div>
  )
}

export { Example }
