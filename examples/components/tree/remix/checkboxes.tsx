import type { Handle } from "@remix-run/component"

import { createTree, type TreeItemData } from "@ui-sdk/remix/tree"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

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
  const log = useLog(handle)
  const tree = createTree(handle, {
    items,
    checkable: true,
    mode: "none",
    checkStrategy: "trunk",
    defaultChecked: ["react", "postgres"],
    defaultExpanded: ["frontend", "backend", "databases"],
    onCheckedChange: (checked) =>
      log(`Checked ${checked.join(", ") || "nothing"}`),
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
          <span mix={tree.mix.checkbox({ value })} />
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
    <div aria-label="Stack" mix={tree.mix.root()}>
      {renderItems(items)}
    </div>
  )
}

export { Example }
