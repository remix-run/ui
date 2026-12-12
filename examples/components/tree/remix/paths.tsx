import type { Handle } from "@remix-run/component"

import {
  createTree,
  treeFromPaths,
  type TreeItemData,
} from "@ui-sdk/remix/tree"
import { ChevronRight, LoaderCircle } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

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
  const log = useLog(handle)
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
          {tree.item(value).pending && <Icon icon={LoaderCircle} />}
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
    <div aria-label="Project" mix={tree.mix.root()}>
      {renderItems(items)}
    </div>
  )
}

export { Example }
