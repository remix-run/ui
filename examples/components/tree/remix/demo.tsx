import type { Handle } from "@remix-run/component"
import { createTree } from "@ui-sdk/remix/tree"
import { ChevronRight, File, Folder, FolderOpen } from "lucide"
import { Icon } from "../../../shared/remix/icon"

type Node = { value: string; label: string; children?: Node[] }

const files: Node[] = [
  {
    value: "app",
    label: "app",
    children: [
      { value: "app/layout.tsx", label: "layout.tsx" },
      { value: "app/page.tsx", label: "page.tsx" },
      {
        value: "app/settings",
        label: "settings",
        children: [{ value: "app/settings/page.tsx", label: "page.tsx" }],
      },
    ],
  },
  {
    value: "components",
    label: "components",
    children: [
      { value: "components/button.tsx", label: "button.tsx" },
      { value: "components/card.tsx", label: "card.tsx" },
    ],
  },
  { value: "components.json", label: "components.json" },
  { value: "package.json", label: "package.json" },
  { value: "README.md", label: "README.md" },
]

function Example(handle: Handle) {
  const tree = createTree(handle, {
    defaultExpanded: ["app"],
    defaultValue: "app/page.tsx",
    onChange: () => handle.update(),
  })

  function renderItems(items: Node[], parent: string | null = null) {
    return items.map(({ value, label, children }) => (
      <div
        key={value}
        mix={tree.mix.item(value, { parent, branch: !!children })}
      >
        <span mix={tree.mix.label({ value })}>
          {children ? (
            <>
              <span mix={tree.mix.indicator({ value })}>
                <Icon icon={ChevronRight} />
              </span>
              <Icon icon={Folder} />
              <Icon icon={FolderOpen} />
            </>
          ) : (
            <Icon icon={File} />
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
    <div aria-label="Files" mix={tree.mix.root()}>
      {renderItems(files)}
    </div>
  )
}

export { Example }
