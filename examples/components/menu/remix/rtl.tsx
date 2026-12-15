import type { Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"
import { ChevronRight, File, Folder, Link, Mail, Share, Trash } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function ShareMenu(handle: Handle) {
  const share = createMenu(handle)
  return () => (
    <>
      <div mix={share.trigger()}>
        <Icon icon={Share} />
        مشاركة
        <Icon icon={ChevronRight} />
      </div>
      <div mix={share.content()}>
        <div mix={share.item("email")}>
          <Icon icon={Mail} />
          البريد الإلكتروني
        </div>
        <div mix={share.item("copy-link")}>
          <Icon icon={Link} />
          نسخ الرابط
        </div>
      </div>
    </>
  )
}

function Example(handle: Handle) {
  let action = ""
  const menu = createMenu(handle, {
    onAction(value) {
      action = value
      handle.update()
    },
  })

  return () => (
    <div dir="rtl" data-slot="stack">
      <button mix={menu.trigger()}>ملف</button>
      <div mix={menu.content()}>
        <menu.Context>
          <div mix={menu.item("new", { shortcut: "mod+n" })}>
            <Icon icon={File} />
            جديد
            <span mix={menu.shortcut()}>
              {formatShortcut("mod+n", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.item("open", { shortcut: "mod+o" })}>
            <Icon icon={Folder} />
            فتح…
            <span mix={menu.shortcut()}>
              {formatShortcut("mod+o", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.separator()} />
          <ShareMenu />
          <div mix={menu.separator()} />
          <div mix={menu.item("delete")}>
            <Icon icon={Trash} />
            حذف
          </div>
        </menu.Context>
      </div>
      <output data-slot="output">
        {action ? `نُفّذ: ${action}` : "اختر عنصرًا"}
      </output>
    </div>
  )
}

export { Example }
