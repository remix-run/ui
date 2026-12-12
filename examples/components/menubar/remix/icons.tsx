import type { Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { createMenubar } from "@ui-sdk/remix/menubar"
import {
  CircleHelp,
  File,
  Folder,
  Redo,
  Save,
  Settings,
  Trash,
  Undo,
  type IconNode,
} from "lucide"
import { Icon } from "../../../shared/remix/icon"

const groups: {
  label: string
  items: {
    label: string
    icon: IconNode
    mirror?: boolean
    destructive?: boolean
  }[]
}[] = [
  {
    label: "File",
    items: [
      { label: "New File", icon: File },
      { label: "Open Folder", icon: Folder },
      { label: "Save", icon: Save },
    ],
  },
  {
    label: "Edit",
    items: [
      { label: "Undo", icon: Undo, mirror: true },
      { label: "Redo", icon: Redo, mirror: true },
    ],
  },
  {
    label: "More",
    items: [
      { label: "Settings", icon: Settings },
      { label: "Help", icon: CircleHelp },
      { label: "Delete", icon: Trash, destructive: true },
    ],
  },
]

function Example(handle: Handle) {
  const bar = createMenubar(handle)
  const menus = groups.map((group) => ({
    ...group,
    menu: createMenu(handle, {
      menubar: () => bar.api,
      onPresent: () => handle.update(),
    }),
  }))
  return () => (
    <div mix={bar.mix.root()}>
      {menus.map(({ label, items, menu }) => (
        <div key={label}>
          <button mix={menu.mix.trigger()}>{label}</button>
          {menu.content.present && (
            <div mix={menu.mix.content()}>
              {items.flatMap(({ label, icon, mirror, destructive }) => [
                destructive && (
                  <div key={`separator-${label}`} mix={menu.mix.separator()} />
                ),
                <div key={label} mix={menu.mix.item(label, { destructive })}>
                  <span mix={menu.mix.itemIcon({ item: label, mirror })}>
                    <Icon icon={icon} />
                  </span>
                  {label}
                </div>,
              ])}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export { Example }
