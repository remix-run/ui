import type { Handle } from "@remix-run/component"
import {
  createTree,
  type TreeItemData,
  type TreeOptions,
} from "@ui-sdk/remix/tree"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const pages: TreeItemData[] = [
  {
    value: "getting-started",
    label: "Getting started",
    children: [
      { value: "introduction", label: "Introduction", href: "#introduction" },
      { value: "installation", label: "Installation", href: "#installation" },
    ],
  },
  {
    value: "components",
    label: "Components",
    children: [
      { value: "accordion", label: "Accordion", href: "#accordion" },
      { value: "dialog", label: "Dialog", href: "#dialog" },
      { value: "tree", label: "Tree", href: "#tree" },
    ],
  },
  { value: "changelog", label: "Changelog", href: "#changelog" },
]

const links = new Set(
  pages
    .flatMap((page) => [page, ...(page.children ?? [])])
    .filter((page) => page.href)
    .map((page) => page.value)
)

function Example(handle: Handle) {
  let current = "tree"
  const options = () =>
    ({
      items: pages,
      mode: "none",
      current,
      onAction(value, { event }) {
        if (!links.has(value)) {
          return
        }
        event?.preventDefault()
        current = value
        tree.instance.setOptions({ ...options(), id: tree.instance.id })
        handle.update()
      },
    }) satisfies TreeOptions
  const tree = createTree(handle, {
    ...options(),
    onChange: () => handle.update(),
  })

  function renderItems(items: TreeItemData[], parent: string | null = null) {
    return items.map(({ value, label, children, href }) => (
      <div
        key={value}
        mix={tree.mix.item(value, { parent, branch: !!children })}
      >
        {href ? (
          <a href={href} mix={tree.mix.label({ value })}>
            {label}
          </a>
        ) : (
          <span mix={tree.mix.label({ value })}>
            {children && (
              <span mix={tree.mix.indicator({ value })}>
                <Icon icon={ChevronRight} />
              </span>
            )}

            <span>{label}</span>
          </span>
        )}
        {children && tree.group({ value }).present && (
          <div mix={tree.mix.group({ value })}>
            {renderItems(children, value)}
          </div>
        )}
      </div>
    ))
  }

  return () => (
    <div aria-label="Docs" mix={tree.mix.root()}>
      {renderItems(pages)}
    </div>
  )
}

export { Example }
