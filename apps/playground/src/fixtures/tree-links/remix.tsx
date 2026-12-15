import { createRoot, type Handle } from "remix/component"
import { createTree } from "@ui-sdk/remix/tree"
import { treeLinksFixture, type TreeFixtureItem } from "tests/fixtures/tree.ts"

function Fixture(handle: Handle) {
  let current = location.hash.slice(1) || "usage"

  const changed = () => {
    current = location.hash.slice(1)
    handle.update()
  }
  window.addEventListener("hashchange", changed)
  handle.signal.addEventListener("abort", () =>
    window.removeEventListener("hashchange", changed)
  )

  const treeOpts = () => ({
    items: treeLinksFixture.items,
    mode: "none" as const,
    current,
  })
  const tree = createTree(handle, treeOpts())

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

  return () => {
    tree.setOptions(treeOpts())
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="tree" aria-label={treeLinksFixture.label} mix={tree.root()}>
          {renderItems(treeLinksFixture.items)}
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {current}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
