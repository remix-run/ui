import { type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"
import { ChevronRight, File, Folder, Link, Mail, Share, Trash } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  let action = ""
  const menu = createMenu(handle, {
    onAction(value) {
      action = value
      handle.update()
    },
    onPresent: () => handle.update(),
  })
  const share = createMenu(handle, {
    parent: menu.api,
    onPresent: () => handle.update(),
  })

  return () => (
    <div dir="rtl" data-slot="stack">
      <button mix={menu.mix.trigger()}>ملف</button>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.item("new", { shortcut: "mod+n" })}>
            <Icon icon={File} />
            جديد
            <span mix={menu.mix.shortcut()}>
              {formatShortcut("mod+n", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.mix.item("open", { shortcut: "mod+o" })}>
            <Icon icon={Folder} />
            فتح…
            <span mix={menu.mix.shortcut()}>
              {formatShortcut("mod+o", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.mix.separator()} />
          <div mix={share.mix.trigger()}>
            <Icon icon={Share} />
            مشاركة
            <Icon icon={ChevronRight} />
          </div>
          {share.content.present && (
            <div mix={share.mix.content()}>
              <div mix={share.mix.item("email")}>
                <Icon icon={Mail} />
                البريد الإلكتروني
              </div>
              <div mix={share.mix.item("copy-link")}>
                <Icon icon={Link} />
                نسخ الرابط
              </div>
            </div>
          )}
          <div mix={menu.mix.separator()} />
          <div mix={menu.mix.item("delete")}>
            <Icon icon={Trash} />
            حذف
          </div>
        </div>
      )}
      <output data-slot="output">
        {action ? `نُفّذ: ${action}` : "اختر عنصرًا"}
      </output>
    </div>
  )
}

export { Example }
