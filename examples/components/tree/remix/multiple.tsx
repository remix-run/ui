import type { Handle } from "@remix-run/component"

import { createTree, type TreeItemData } from "@ui-sdk/remix/tree"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const items: TreeItemData[] = [
  {
    value: "inbox",
    label: "Inbox",
    children: [
      { value: "updates", label: "Updates" },
      { value: "forums", label: "Forums" },
      { value: "promotions", label: "Promotions" },
    ],
  },
  {
    value: "projects",
    label: "Projects",
    children: [
      { value: "website", label: "Website" },
      { value: "mobile", label: "Mobile app" },
    ],
  },
  { value: "archive", label: "Archive" },
  { value: "trash", label: "Trash" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const tree = createTree(handle, {
    items,
    mode: "multiple",
    defaultValue: ["updates", "website"],
    expandOnPress: false,
    defaultExpanded: ["inbox", "projects"],
    onValueChange(value) {
      if (Array.isArray(value)) {
        log(`${value.length} selected: ${value.join(", ")}`)
      }
    },
    onChange: () => handle.update(),
  })

  function renderItems(items: TreeItemData[], parent: string | null = null) {
    return items.map(({ value, label, children }) => (
      <div
        key={value}
        mix={tree.mix.item(value, { parent, branch: !!children })}
      >
        <span mix={tree.mix.label({ value })}>
          {children && (
            <span mix={tree.mix.indicator({ value })}>
              <Icon icon={ChevronRight} />
            </span>
          )}

          <span>{label}</span>
        </span>
        {children && tree.group({ value }).present && (
          <div mix={tree.mix.group({ value })}>
            {renderItems(children, value)}
          </div>
        )}
      </div>
    ))
  }

  return () => (
    <div aria-label="Folders" mix={tree.mix.root()}>
      {renderItems(items)}
    </div>
  )
}

export { Example }
