import type { Handle } from "remix/component"
import { createTree, type TreeItemData } from "@ui-sdk/remix/tree"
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

  const tree = createTree(handle, {
    items: pages,
    mode: "none",
    current,
    onAction(value, { event }) {
      if (!links.has(value)) {
        return
      }
      event?.preventDefault()
      current = value
      handle.update()
    },
  })

  function renderItems(items: TreeItemData[], parent: string | null = null) {
    return items.map(({ value, label, children, href }) => {
      const item = tree.item(value, { parent, branch: !!children })
      return (
        <div key={value} mix={item}>
          {href ? (
            <a href={href} mix={item.label()}>
              {label}
            </a>
          ) : (
            <span mix={item.label()}>
              {children && (
                <span mix={item.indicator()}>
                  <Icon icon={ChevronRight} />
                </span>
              )}

              <span>{label}</span>
            </span>
          )}
          {children && (
            <div mix={item.group()}>{renderItems(children, value)}</div>
          )}
        </div>
      )
    })
  }

  return () => {
    tree.setOptions({ current })
    return (
      <div aria-label="Docs" mix={tree}>
        {renderItems(pages)}
      </div>
    )
  }
}

export { Example }
