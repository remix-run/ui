import type { Handle } from "remix/component"

import {
  createTree,
  treeFromPaths,
  type TreeItemData,
} from "@ui-sdk/remix/tree"
import { ChevronRight, LoaderCircle } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const paths = [
  "src/index.ts",
  "src/lib/format.ts",
  "src/lib/parse.ts",
  "src/routes/home.tsx",
  "src/routes/about.tsx",
  "tests/",
  "package.json",
  "tsconfig.json",
]

const items = treeFromPaths(paths)
const files = new Set(paths.filter((path) => !path.endsWith("/")))

function Example(handle: Handle) {
  const log = getLog(handle)
  const tree = createTree(handle, {
    paths,
    defaultExpanded: ["src"],
    defaultValue: "src/index.ts",
    activation: "automatic",
    async onAction(value) {
      if (!files.has(value)) {
        return
      }
      await new Promise((resolve) => setTimeout(resolve, 600))
      log(`Opened ${value}`)
    },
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

            <span>{label}</span>
            {item.state.pending && <Icon icon={LoaderCircle} />}
          </span>
          {children && (
            <div mix={item.group()}>{renderItems(children, value)}</div>
          )}
        </div>
      )
    })
  }

  return () => (
    <div aria-label="Project" mix={tree}>
      {renderItems(items)}
    </div>
  )
}

export { Example }
