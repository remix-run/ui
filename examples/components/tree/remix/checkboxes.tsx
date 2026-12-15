import type { Handle } from "remix/component"

import { createTree, type TreeItemData } from "@ui-sdk/remix/tree"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const items: TreeItemData[] = [
  {
    value: "frontend",
    label: "Frontend",
    children: [
      { value: "react", label: "React" },
      { value: "vue", label: "Vue" },
      { value: "svelte", label: "Svelte" },
    ],
  },
  {
    value: "backend",
    label: "Backend",
    children: [
      { value: "node", label: "Node" },
      {
        value: "databases",
        label: "Databases",
        children: [
          { value: "postgres", label: "Postgres" },
          { value: "sqlite", label: "SQLite" },
        ],
      },
    ],
  },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const tree = createTree(handle, {
    items,
    checkable: true,
    mode: "none",
    checkStrategy: "trunk",
    defaultChecked: ["react", "postgres"],
    defaultExpanded: ["frontend", "backend", "databases"],
    onCheckedChange: (checked) =>
      log(`Checked ${checked.join(", ") || "nothing"}`),
  })

  function renderItems(items: TreeItemData[], parent: string | null = null) {
    return items.map(({ value, label, children }) => {
      const item = tree.item(value, { parent, branch: !!children })
      return (
        <div key={value} mix={item}>
          <span mix={item.label()}>
            {children && (
              <span mix={item.indicator()}>
                <Icon icon={ChevronRight} />
              </span>
            )}
            <span mix={item.checkbox()} />
            <span>{label}</span>
          </span>
          {children && (
            <div mix={item.group()}>{renderItems(children, value)}</div>
          )}
        </div>
      )
    })
  }

  return () => (
    <div aria-label="Stack" mix={tree}>
      {renderItems(items)}
    </div>
  )
}

export { Example }
