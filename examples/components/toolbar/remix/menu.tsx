import { on, type Handle } from "remix/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { createMenu } from "@ui-sdk/remix/menu"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"
function Example(handle: Handle) {
  const log = getLog(handle)
  const toolbar = createToolbar(handle)
  const menu = createMenu(handle, {
    onAction: (value) => log(`Shared by ${value}`),
  })
  return () => (
    <div aria-label="Document" mix={toolbar}>
      <toolbar.Context>
        <button mix={[toolbar.button(), on("click", () => log("Saved"))]}>
          Save
        </button>
        <button mix={menu.trigger()}>
          Share <Icon icon={ChevronDown} />
        </button>
        <div mix={menu.content()}>
          <div mix={menu.item("email")}>Email</div>
          <div mix={menu.item("link")}>Copy Link</div>
        </div>
        <button mix={[toolbar.button(), on("click", () => log("Printed"))]}>
          Print
        </button>
      </toolbar.Context>
    </div>
  )
}

export { Example }
