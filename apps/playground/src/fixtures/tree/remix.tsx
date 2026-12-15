import { createRoot, on, type Handle } from "remix/component"
import { createTree, createTreeController } from "@ui-sdk/remix/tree"
import { treeOptions } from "tests/fixtures/page.ts"
import {
  describeTree,
  treeFixture,
  type TreeFixtureItem,
} from "tests/fixtures/tree.ts"

const controller = createTreeController()

function Fixture(handle: Handle<{ data?: boolean }>) {
  let action = ""
  const { cancel, ...options } = treeOptions()

  const tree = createTree(handle, {
    controller,
    items: handle.props.data ? treeFixture.items : undefined,
    ...options,
    onValueChange: (value) => {
      action = describeTree("selected", value)
      handle.update()
    },
    onExpandedChange: (expanded, details) => {
      if (
        cancel &&
        expanded.includes(cancel) &&
        !controller.isExpanded(cancel)
      ) {
        return details.cancel()
      }
      action = describeTree("expanded", expanded)
      handle.update()
    },
    onCheckedChange: (checked) => {
      action = describeTree("checked", checked)
      handle.update()
    },
    onAction: (value) => {
      action = describeTree("action", value)
      handle.update()
    },
  })

  function renderItems(items: TreeFixtureItem[], parent: string | null = null) {
    return items.map((item) => {
      const hasChildren = Boolean(item.children)
      const treeGroup = tree.group({ value: item.value })
      return (
        <div
          key={item.value}
          class="tree-item"
          mix={tree.item(item.value, {
            parent,
            branch: hasChildren || undefined,
            disabled: item.disabled,
          })}
        >
          {hasChildren ? (
            <span
              class="tree-indicator"
              mix={tree.indicator({ value: item.value })}
            >
              ▸
            </span>
          ) : null}
          {options.checkable ? (
            <span
              class="tree-checkbox"
              mix={tree.checkbox({ value: item.value })}
            />
          ) : null}
          {item.href ? (
            <a
              class="tree-label"
              href={item.href}
              mix={tree.label({ value: item.value })}
            >
              {item.label}
            </a>
          ) : (
            <span class="tree-label" mix={tree.label({ value: item.value })}>
              {item.label}
            </span>
          )}
          {hasChildren && treeGroup.present ? (
            <div class="tree-group" mix={treeGroup}>
              {renderItems(item.children!, item.value)}
            </div>
          ) : null}
        </div>
      )
    })
  }

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="tree" aria-label={treeFixture.label} mix={tree.root()}>
        {renderItems(treeFixture.items)}
      </div>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <button
        mix={on("click", () => {
          controller.expandAll()
        })}
      >
        Expand all
      </button>
      <button
        mix={on("click", () => {
          controller.collapseAll()
        })}
      >
        Collapse all
      </button>
      <button mix={on("click", () => controller.reveal("dialog.tsx"))}>
        Reveal dialog
      </button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
