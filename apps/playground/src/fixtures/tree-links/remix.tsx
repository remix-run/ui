import { createRoot, type Handle } from "@remix-run/component"
import { createTree } from "@ui-sdk/remix/tree"
import { treeLinksFixture, type TreeFixtureItem } from "tests/fixtures/tree.ts"

function Fixture(handle: Handle) {
  let current = location.hash.slice(1) || "usage"
  let syncing = false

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
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })
  const tree = createTree(handle, treeOpts())

  function renderItems(items: TreeFixtureItem[], parent: string | null = null) {
    return items.map((item) => {
      const hasChildren = Boolean(item.children)
      return (
        <div
          key={item.value}
          class="tree-item"
          mix={tree.mix.item(item.value, {
            parent,
            branch: hasChildren || undefined,
            disabled: item.disabled,
          })}
        >
          {hasChildren ? (
            <span
              class="tree-indicator"
              mix={tree.mix.indicator({ value: item.value })}
            >
              ▸
            </span>
          ) : null}
          {item.href ? (
            <a
              class="tree-label"
              href={item.href}
              mix={tree.mix.label({ value: item.value })}
            >
              {item.label}
            </a>
          ) : (
            <span
              class="tree-label"
              mix={tree.mix.label({ value: item.value })}
            >
              {item.label}
            </span>
          )}
          {hasChildren && tree.group({ value: item.value }).present ? (
            <div class="tree-group" mix={tree.mix.group({ value: item.value })}>
              {renderItems(item.children!, item.value)}
            </div>
          ) : null}
        </div>
      )
    })
  }

  return () => {
    syncing = true
    try {
      tree.instance.setOptions({ ...treeOpts(), id: tree.instance.id })
    } finally {
      syncing = false
    }

    return (
      <div class="fixture">
        <button>Before</button>
        <div
          class="tree"
          aria-label={treeLinksFixture.label}
          mix={tree.mix.root()}
        >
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
