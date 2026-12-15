import type { Handle } from "remix/component"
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

function GroupMenu(
  handle: Handle<{
    label: string
    items: (typeof groups)[number]["items"]
  }>
) {
  const menu = createMenu(handle)
  return () => (
    <>
      <button mix={menu.trigger()}>{handle.props.label}</button>
      <div mix={menu.content()}>
        {handle.props.items.flatMap(({ label, icon, mirror, destructive }) => {
          const option = menu.item(label, { destructive })
          return [
            destructive && (
              <div key={`separator-${label}`} mix={menu.separator()} />
            ),
            <div key={label} mix={option}>
              <span mix={option.icon({ mirror })}>
                <Icon icon={icon} />
              </span>
              {label}
            </div>,
          ]
        })}
      </div>
    </>
  )
}

function Example(handle: Handle) {
  const bar = createMenubar(handle)
  return () => (
    <div mix={bar}>
      <bar.Context>
        {groups.map(({ label, items }) => (
          <GroupMenu key={label} label={label} items={items} />
        ))}
      </bar.Context>
    </div>
  )
}

export { Example }
